import assert from 'node:assert/strict';
import test from 'node:test';
import { isDisplayableReviewComment } from './reviews';

test('hides comments shorter than 15 characters', () => {
  assert.equal(isDisplayableReviewComment('Lovely piece'), false);
  assert.equal(isDisplayableReviewComment('Beautifully made'), true);
});

test('hides placeholder comments regardless of their length', () => {
  assert.equal(
    isDisplayableReviewComment('This is a placeholder review for the homepage.'),
    false
  );
  assert.equal(isDisplayableReviewComment('Lorem ipsum dolor sit amet, consectetur.'), false);
});
