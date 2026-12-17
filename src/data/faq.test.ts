import assert from 'node:assert/strict';
import test from 'node:test';
import { DEFAULT_FAQ_CONTENT } from '@/data/defaultFaq';
import { faqContentSchema } from '@/lib/faqValidation';

test('starter FAQ content includes every requested category and question with an answer', () => {
  const parsed = faqContentSchema.safeParse(DEFAULT_FAQ_CONTENT);

  assert.equal(parsed.success, true);
  assert.equal(DEFAULT_FAQ_CONTENT.categories.length, 6);
  assert.equal(DEFAULT_FAQ_CONTENT.questions.length, 36);
  assert.ok(DEFAULT_FAQ_CONTENT.questions.every((question) => question.answer.trim().length > 0));
  assert.ok(
    DEFAULT_FAQ_CONTENT.questions.every((question) =>
      question.links.every((link) => link.href.startsWith('/') && !link.href.startsWith('//'))
    )
  );
});

test('FAQ content rejects a non-approved external answer link', () => {
  const content = {
    ...DEFAULT_FAQ_CONTENT,
    questions: DEFAULT_FAQ_CONTENT.questions.map((question, index) =>
      index === 0
        ? { ...question, links: [{ label: 'External site', href: 'https://example.com' }] }
        : question
    ),
  };

  assert.equal(faqContentSchema.safeParse(content).success, false);
});

test('FAQ content rejects questions assigned to missing categories and blank answers', () => {
  const content = {
    ...DEFAULT_FAQ_CONTENT,
    questions: DEFAULT_FAQ_CONTENT.questions.map((question, index) =>
      index === 0
        ? { ...question, categoryId: 'missing-category', answer: '  ' }
        : question
    ),
  };

  assert.equal(faqContentSchema.safeParse(content).success, false);
});
