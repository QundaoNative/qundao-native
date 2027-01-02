import assert from 'node:assert/strict';
import test from 'node:test';
import { JOURNAL_ISSUES } from '../src/data/journalData.js';
import { FIELD_NOTES_DATA, LOCALE_ORDER } from '../src/data/siteData.js';
import { EVENTS_CALENDAR_META, UPCOMING_EVENTS } from '../src/data/upcomingEvents.js';
import { journalArticlePath, renderJournalArticle, renderSubpageMarkup } from '../src/subpages.js';

for (const locale of LOCALE_ORDER) {
  test(`${locale}: local event evidence, upcoming calendar, and join links`, () => {
    const gallery = renderSubpageMarkup('field-notes', locale);
    const journal = renderSubpageMarkup('journal', locale);
    const contact = renderSubpageMarkup('connect', locale);
    const editionIds = new Set();

    if (UPCOMING_EVENTS.length > 0) {
      assert.ok(gallery.includes(EVENTS_CALENDAR_META.title[locale]));
      for (const ev of UPCOMING_EVENTS) {
        assert.ok(gallery.includes(`href="${ev.lumaUrl}"`));
        assert.ok(gallery.includes('luma-checkout--button'));
        assert.ok(gallery.includes('data-luma-action="checkout"'));
        assert.ok(gallery.includes(`data-luma-event-id="${ev.lumaEventId}"`));
        assert.ok(gallery.includes(`src="${ev.cover.src}"`));
        assert.ok(gallery.includes(ev.venue[locale]));
      }
    }

    for (const issue of JOURNAL_ISSUES) {
      const reader = renderJournalArticle(issue.id, locale);
      assert.ok(reader.includes('href="/connect#wechat"'));
      if (!issue.editionId) continue;
      assert.ok(!editionIds.has(issue.editionId), `Duplicate edition mapping: ${issue.editionId}`);
      editionIds.add(issue.editionId);
      const edition = FIELD_NOTES_DATA.editions.find(({ id }) => id === issue.editionId);
      assert.ok(edition, `Unknown edition: ${issue.editionId}`);
      const card = gallery.split(`<article id="${edition.id}"`)[1]?.split('</article>')[0];
      assert.ok(card?.includes(`href="${journalArticlePath(issue.id)}"`));
      assert.ok(card?.includes(`datetime="${edition.date.replaceAll('.', '-')}"`));
      assert.ok(card?.includes(edition.location[locale]));
      assert.ok(reader.includes(`href="/field-notes#${edition.id}"`));
    }

    assert.ok(editionIds.size >= 4, 'Expected links for the four existing event recaps');
    assert.ok(gallery.includes('href="/connect#wechat"'));
    assert.ok(journal.includes('href="/connect#wechat"'));
    assert.match(contact, /<article id="wechat"[\s\S]*src="\/images\/wechat-qr-poetcoderjun\.png"/);
    assert.match(contact, /<article id="field-notes"[\s\S]*href="\/field-notes"/);
    assert.ok(!/Event Calendar|活動日曆|活动日历/.test(contact));
  });
}
