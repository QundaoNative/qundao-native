"""Regression fixtures for robots rules, noindex tokens and sitemap parsing."""

from pathlib import Path
from runpy import run_path
import unittest

check = run_path(str(Path(__file__).with_name('check-search.py')))


class SearchCheckTests(unittest.TestCase):
    def test_named_robots_groups_override_wildcard_and_merge(self):
        groups = check['robots_groups']('''
# Cloudflare sample fixture
User-agent: *
Content-Signal: search=yes, ai-input=no, ai-train=no
Disallow: /
User-agent: Googlebot
User-agent: Bingbot
Allow: /
Disallow: /journal/*/private$
User-agent: Googlebot
Allow: /journal/issue/private$
Sitemap: https://qundao.world/sitemap.xml
''')
        google = check['crawler_directives'](groups, 'GOOGLEBOT')
        bing = check['crawler_directives'](groups, 'bingbot')
        gpt = check['crawler_directives'](groups, 'GPTBot')
        self.assertFalse(check['blocked'](google, '/journal/issue/private'))
        self.assertTrue(check['blocked'](bing, '/journal/issue/private'))
        self.assertFalse(check['blocked'](bing, '/journal/issue/private/'))
        self.assertTrue(check['blocked'](gpt, '/journal'))
        self.assertIn(('content-signal', 'search=yes, ai-input=no, ai-train=no'), gpt)

    def test_index_directives_ignore_unrelated_values(self):
        self.assertFalse(check['has_noindex'](['max-image-preview:none, nosnippet']))
        self.assertTrue(check['has_noindex'](['nofollow, NOINDEX']))
        self.assertTrue(check['has_noindex'](['googlebot: none']))

    def test_only_recognized_vercel_auth_responses_pass_preview_gate(self):
        gate = check['vercel_auth_gate']
        self.assertTrue(gate(401, {'Server': 'Vercel'}))
        self.assertTrue(gate(302, {'Server': 'Vercel', 'Location': 'https://vercel.com/sso-api?url=example'}))
        self.assertFalse(gate(302, {'Server': 'Vercel', 'Location': '/login'}))
        self.assertFalse(gate(302, {'Server': 'Vercel', 'Location': 'https://vercel.com.example.org/sso-api'}))
        self.assertFalse(gate(401, {'Server': 'Example'}))

    def test_sitemap_rejects_duplicate_and_noncanonical_urls(self):
        def sitemap(*urls):
            return ('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
                    ''.join(f'<url><loc>{url}</loc></url>' for url in urls) + '</urlset>').encode()

        canonical = 'https://qundao.world/journal'
        self.assertEqual(check['sitemap_locations'](sitemap(canonical)), {canonical})
        for urls in [(canonical, canonical), (canonical + '/',), (canonical + '?article=old',), ('https://example.com/',)]:
            with self.subTest(urls=urls), self.assertRaises(ValueError):
                check['sitemap_locations'](sitemap(*urls))


if __name__ == '__main__':
    unittest.main()
