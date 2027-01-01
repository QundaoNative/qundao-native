import './styles/subpages.css';
import { getJournalArticleMeta, getLocale, renderJournalArticle, setLocale } from './subpages.js';

const root = document.getElementById('article-root');
const articleId = root.dataset.article;

function renderLocale(requestedLocale) {
  const locale = setLocale(requestedLocale);
  const meta = getJournalArticleMeta(articleId, locale);
  document.title = meta.seoTitle;
  document.querySelector('meta[name="description"]').content = meta.seoDescription;
  if (root.dataset.locale !== locale) {
    root.innerHTML = renderJournalArticle(articleId, locale);
    root.dataset.locale = locale;
  }
}

renderLocale(getLocale());
root.addEventListener('click', (event) => {
  const choice = event.target.closest('[data-set-locale]');
  if (!choice || choice.dataset.setLocale === root.dataset.locale) return;
  renderLocale(choice.dataset.setLocale);
  root.querySelector('[data-set-locale][aria-pressed="true"]')?.focus({ preventScroll: true });
});
