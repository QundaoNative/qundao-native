"""Check site search artifacts in dist, on production, or on a Vercel preview."""

import argparse
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys
import time
from urllib.error import HTTPError, URLError
from urllib.parse import urljoin, urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener
from xml.etree import ElementTree


ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://qundao.world'
STAGES = {'/manifesto', '/field-notes', '/journal', '/connect'}
REDIRECTS = {'/ecosystem': '/manifesto', '/programs': '/field-notes', '/open-source': '/manifesto', '/join': '/connect'}
SITEMAP_NS = '{http://www.sitemaps.org/schemas/sitemap/0.9}'
BODY_LIMIT = 2 * 1024 * 1024
GEO_AGENTS = {
    'OAI-SearchBot': 'AI search',
    'Claude-SearchBot': 'AI search',
    'PerplexityBot': 'AI search',
    'ChatGPT-User': 'user retrieval',
    'Claude-User': 'user retrieval',
    'Perplexity-User': 'user retrieval',
    'GPTBot': 'model training',
    'ClaudeBot': 'model training',
    'Google-Extended': 'Google product control',
}


def require(condition, detail):
    if not condition:
        raise ValueError(detail)


class Page(HTMLParser):
    def __init__(self, markup):
        super().__init__()
        self.lang = ''
        self.canonicals = []
        self.meta = {}
        self.links = set()
        self.titles = []
        self.headings = []
        self.article_body = False
        self.json_ld = []
        self.dates = set()
        self.visible_text = []
        self.in_json_ld = False
        self.in_body = False
        self.in_text = None
        self.feed(markup)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'html':
            self.lang = attrs.get('lang', '')
        if tag == 'body':
            self.in_body = True
        if tag == 'script' and attrs.get('type') == 'application/ld+json':
            self.in_json_ld = True
            self.json_ld.append('')
        if tag == 'time' and attrs.get('datetime'):
            self.dates.add(attrs['datetime'])
        if tag == 'link' and 'canonical' in (attrs.get('rel') or '').lower().split():
            self.canonicals.append(attrs.get('href'))
        if tag == 'meta':
            key = (attrs.get('name') or attrs.get('property') or '').lower()
            self.meta.setdefault(key, []).append(attrs.get('content') or '')
        if tag == 'a' and attrs.get('href'):
            self.links.add(attrs['href'])
        if tag in ('title', 'h1'):
            self.in_text = tag
            (self.titles if tag == 'title' else self.headings).append('')
        if tag == 'div' and 'qd-reader-body' in (attrs.get('class') or '').split():
            self.article_body = True

    def handle_data(self, data):
        if self.in_json_ld:
            self.json_ld[-1] += data
        elif self.in_body:
            self.visible_text.append(data)
        if self.in_text:
            (self.titles if self.in_text == 'title' else self.headings)[-1] += data

    def handle_endtag(self, tag):
        if tag == 'script':
            self.in_json_ld = False
        if tag == 'body':
            self.in_body = False
        if tag == self.in_text:
            self.in_text = None


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def fetch(origin, path):
    opener = build_opener(NoRedirect())
    request = Request(origin + path, headers={'User-Agent': 'Qundao-Search-Health/1.0'})
    for attempt in range(3):
        try:
            with opener.open(request, timeout=10) as response:
                body = response.read(BODY_LIMIT + 1)
                require(len(body) <= BODY_LIMIT, f'{path}: response exceeds size limit')
                return response.status, response.headers, body
        except HTTPError as error:
            with error:
                if error.code not in (429, 500, 502, 503, 504) or attempt == 2:
                    return error.code, error.headers, b''
        except (URLError, TimeoutError):
            if attempt == 2:
                raise
        time.sleep(attempt + 1)


def sitemap_locations(body):
    require(b'<!DOCTYPE' not in body and b'<!ENTITY' not in body, 'Unexpected sitemap declaration')
    root = ElementTree.fromstring(body)
    require(root.tag == SITEMAP_NS + 'urlset', 'Sitemap is not an XML urlset')
    urls = [node.findtext(SITEMAP_NS + 'loc') for node in root.findall(SITEMAP_NS + 'url')]
    require(urls and None not in urls and len(urls) == len(set(urls)), 'Missing or duplicate sitemap URLs')
    for url in urls:
        require(re.fullmatch(re.escape(SITE) + r'/(?:[a-z0-9-]+(?:/[a-z0-9-]+)*)?', url), f'Invalid sitemap URL: {url}')
    return set(urls)


def robots_groups(text):
    groups = []
    agents, directives = [], []
    for line in text.splitlines():
        name, _, value = line.partition('#')[0].partition(':')
        name, value = name.strip().lower(), value.strip()
        if name == 'user-agent' and value:
            if directives:
                groups.append((agents, directives))
                agents, directives = [], []
            agents.append(value.lower())
        elif agents and name in {'allow', 'disallow', 'content-signal'}:
            directives.append((name, value))
    return groups + [(agents, directives)]


def crawler_directives(groups, agent):
    agent = agent.lower()
    exact = [directives for agents, directives in groups if agent in agents]
    matches = exact or [directives for agents, directives in groups if '*' in agents]
    return [directive for directives in matches for directive in directives]


def blocked(directives, path):
    matches = []
    for name, pattern in directives:
        if name not in {'allow', 'disallow'} or not pattern.startswith('/'):
            continue
        prefix = pattern.removesuffix('$')
        expression = '.*'.join(re.escape(part) for part in prefix.split('*'))
        if re.match(expression + ('$' if pattern.endswith('$') else ''), path):
            matches.append((len(pattern), name == 'allow'))
    return bool(matches) and not max(matches)[1]


def has_noindex(values):
    return any(re.fullmatch(r'(?:(?:[\w-]*bot|robots)\s*:\s*)?(?:noindex|none)', token.strip(), re.IGNORECASE)
               for value in values for token in value.split(','))


def report_geo_policy(groups, paths):
    for agent, purpose in GEO_AGENTS.items():
        directives = crawler_directives(groups, agent)
        blocked_count = sum(blocked(directives, path) for path in paths)
        signals = ', '.join(value for name, value in directives if name == 'content-signal') or 'unspecified'
        print(f'robots.txt {agent} ({purpose}): {blocked_count}/{len(paths)} canonical paths disallowed; signals {signals}')


def vercel_auth_gate(status, headers):
    if headers.get('Server', '').lower() != 'vercel':
        return False
    if status == 401:
        return True
    location = urlsplit(headers.get('Location', ''))
    return status in {302, 303, 307} and location.scheme == 'https' and (location.netloc, location.path) in {
        ('vercel.com', '/sso-api'),
        ('vercel.com', '/login'),
        ('vercel.com', '/api/auth/sso'),
        ('auth.vercel.com', '/sso/authorize'),
    }


def check_schema(page, canonical, is_article):
    require(len(page.json_ld) == 1, f'{canonical}: expected one JSON-LD document')
    data = json.loads(page.json_ld[0])
    require(data.get('@context') == 'https://schema.org', f'{canonical}: invalid schema.org context')
    if is_article:
        visible = ''.join(page.visible_text)
        require(data.get('@type') == 'Article' and data.get('headline') == page.headings[0].strip()
                and data.get('mainEntityOfPage') == canonical and data.get('url') == canonical,
                f'{canonical}: article headline or URL differs from HTML')
        require(data.get('inLanguage') == page.lang and data.get('image') == page.meta['og:image']
                and data.get('description') in visible and data.get('datePublished') in page.dates,
                f'{canonical}: article language, image, description or date differs from HTML')
        require(data.get('author') and all(credit.get('name') and credit['name'] in visible
                                           for credit in data['author']), f'{canonical}: missing visible authorship')
        require(data.get('publisher', {}).get('@id') == SITE + '/#organization',
                f'{canonical}: wrong publisher entity')
        return

    entities = {entry.get('@type'): entry for entry in data.get('@graph', [])}
    for kind, fragment in {'WebSite': '#website', 'Organization': '#organization'}.items():
        entity = entities.get(kind, {})
        require(entity.get('@id') == canonical + fragment and entity.get('url') == canonical
                and entity.get('name') == '群島' and entity.get('alternateName') == 'Qundao',
                f'{canonical}: incorrect {kind} identity')
    require(entities['WebSite'].get('publisher') == {'@id': canonical + '#organization'}
            and entities['Organization'].get('logo') in page.meta['og:image'],
            f'{canonical}: incorrect publisher link or organization logo')


def check_page(path, body, headers, preview):
    page = Page(body.decode('utf-8'))
    canonical = SITE + path
    require(page.lang == 'zh-HK', f'{path}: expected zh-HK HTML')
    require(page.canonicals == [canonical], f'{path}: expected one self-canonical ({page.canonicals})')
    require(page.meta.get('og:url') == [canonical], f'{path}: og:url differs from canonical')
    require(len(page.titles) == 1 and page.titles[0].strip(), f'{path}: missing or duplicate title')
    desc = page.meta.get('description', [])
    require(len(desc) == 1 and desc[0].strip(), f'{path}: missing or duplicate description')
    require(len(page.headings) == 1 and page.headings[0].strip(), f'{path}: expected one nonempty H1')
    header_tags = headers.get_all('X-Robots-Tag', []) if headers else []
    require(has_noindex(header_tags) == preview, f'{path}: unexpected X-Robots-Tag {header_tags}')
    for key in ('robots', 'googlebot', 'bingbot'):
        require(not has_noindex(page.meta.get(key, [])), f'{path}: unexpected {key} noindex')
    images = page.meta.get('og:image', [])
    require(len(images) == 1 and images[0].startswith(SITE + '/images/'), f'{path}: expected a first-party og:image')
    if path.startswith('/journal/'):
        require(page.article_body and '/journal' in page.links, f'{path}: missing static article or journal link')
        check_schema(page, canonical, is_article=True)
    elif path == '/':
        check_schema(page, canonical, is_article=False)
    return page


def check_site(origin=None, preview=False, allow_protected=False):
    expected = sitemap_locations((ROOT / 'public/sitemap.xml').read_bytes())
    paths = {urlsplit(url).path for url in expected}
    require(STAGES | {'/'} <= paths, 'Missing homepage or primary pages from sitemap')
    if origin:
        status, headers, robots = fetch(origin, '/robots.txt')
        if preview and allow_protected and vercel_auth_gate(status, headers):
            root_status, root_headers, _ = fetch(origin, '/')
            require(vercel_auth_gate(root_status, root_headers),
                    'Vercel protection response must also cover the homepage')
            print(f'Vercel Authentication gates / ({root_status}) and /robots.txt ({status}). '
                  'Built artifacts checked separately by CI.')
            return
        location = urlsplit(headers.get('Location', ''))
        redirect = f' to {location.netloc}{location.path}' if location.netloc else ''
        require(status == 200 and headers.get_content_type() == 'text/plain',
                f'robots.txt: expected text/plain 200, got {status}{redirect}')
        status, headers, sitemap = fetch(origin, '/sitemap.xml')
        require(status == 200 and headers.get_content_type() in {'application/xml', 'text/xml'},
                f'sitemap.xml: expected XML 200, got {status}')
    else:
        robots = (ROOT / 'dist/robots.txt').read_bytes()
        sitemap = (ROOT / 'dist/sitemap.xml').read_bytes()
        files = {f'/{file.parent.relative_to(ROOT / "dist").as_posix()}' for file in (ROOT / 'dist').rglob('index.html')}
        require((files - {'/.'}) | {'/'} == paths, 'Built HTML routes differ from sitemap')

    robots = robots.decode('utf-8-sig')
    require(re.search(r'^sitemap:\s*' + re.escape(SITE) + r'/sitemap\.xml\s*$', robots, re.I | re.M), 'robots.txt: missing sitemap discovery line')
    groups = robots_groups(robots)
    report_geo_policy(groups, paths)
    for agent in ('Googlebot', 'bingbot'):
        directives = crawler_directives(groups, agent)
        require(not any(blocked(directives, path) for path in paths), f'robots.txt blocks a canonical page for {agent}')
        require(not any(re.search(r'(?:^|,)\s*search\s*=\s*no\s*(?:,|$)', value, re.I)
                        for name, value in directives if name == 'content-signal'), f'robots.txt disallows search use for {agent}')
    require(sitemap_locations(sitemap) == expected, 'Served sitemap URLs differ from the repository version')

    def read_page(path):
        if origin:
            code, headers, body = fetch(origin, path)
            require(code == 200 and headers.get_content_type() == 'text/html', f'{path}: expected HTML 200, got {code}')
        else:
            headers, body = None, (ROOT / 'dist' / path.lstrip('/') / 'index.html').read_bytes()
        return path, check_page(path, body, headers, preview)

    with ThreadPoolExecutor(max_workers=4) as pool:
        pages = dict(pool.map(read_page, sorted(paths)))
        home = pages['/']
        require(STAGES <= home.links, 'Homepage does not link to all primary pages in HTML')
        if not origin or preview:
            require('群島' in home.headings[0] and re.search(r'群島.*Qundao.*香港\s+AI\s+社群', home.titles[0]),
                    'Homepage title and H1 must identify Qundao and the Hong Kong AI community')
            text = ''.join(home.visible_text)
            require(all(phrase in text for phrase in ('群岛', 'Qundao', '銅鑼灣', '開放麥', '實戰工作坊')),
                    'Homepage brand aliases and activity details must be present in the initial HTML body')
        require((paths - STAGES - {'/'}) <= pages['/journal'].links, 'Journal does not link to all articles in HTML')
        require(len({page.titles[0] for page in pages.values()}) == len(paths), 'Duplicate page titles')
        require(len({page.meta['description'][0] for page in pages.values()}) == len(paths), 'Duplicate page descriptions')

        def check_image(path):
            if origin:
                status, headers, _ = fetch(origin, path)
                require(status == 200 and headers.get_content_maintype() == 'image', f'{path}: og:image returned {status}')
            else:
                require((ROOT / 'dist' / path.lstrip('/')).is_file(), f'{path}: missing og:image')

        list(pool.map(check_image, sorted({urlsplit(page.meta['og:image'][0]).path for page in pages.values()})))
        if origin:
            redirects = dict(REDIRECTS)
            redirects.update({path + '/': path for path in paths - {'/'}})

            def check_redirect(item):
                source, target = item
                status, headers, _ = fetch(origin, source)
                require(status in {301, 308} and urljoin(origin, headers.get('Location', '')) == origin + target,
                        f'{source}: expected permanent redirect to {target}, got {status} {headers.get("Location", "")}')

            list(pool.map(check_redirect, redirects.items()))
            for missing in ('/search-check-not-found', '/journal/search-check-not-found'):
                require(fetch(origin, missing)[0] == 404, f'{missing}: expected a real 404')

    print(f'{origin or "dist"}: {len(paths)} canonical pages with crawlable links, unique metadata, sitemap and robots.txt verified')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--live', action='store_true')
    mode.add_argument('--preview', metavar='VERCEL_URL')
    parser.add_argument('--allow-protected-preview', action='store_true')
    args = parser.parse_args()
    if args.preview and not re.fullmatch(r'https://[a-z0-9-]+\.vercel\.app/?', args.preview):
        parser.error('Preview must be an HTTPS vercel.app origin')
    try:
        origin = SITE if args.live else args.preview and args.preview.rstrip('/')
        check_site(origin, bool(args.preview), args.allow_protected_preview)
    except (ValueError, OSError, ElementTree.ParseError) as error:
        print(f'Search check failed: {error}', file=sys.stderr)
        sys.exit(1)


if __name__ == '__main__':
    main()
