import assert from 'node:assert/strict';
import test from 'node:test';
import { getApiErrorMessage } from './apiErrorMessage';

test('preserves the server validation summary for the admin form', () => {
  assert.equal(
    getApiErrorMessage(
      {
        error: 'images: At least one image is required.',
        fieldErrors: { images: ['At least one image is required.'] },
      },
      'Could not save product.'
    ),
    'images: At least one image is required.'
  );
});

test('formats field-wise server errors when no summary is provided', () => {
  assert.equal(
    getApiErrorMessage(
      { fieldErrors: { price: ['Must be positive.'], images: ['Invalid image URL.'] } },
      'Could not save product.'
    ),
    'price: Must be positive.; images: Invalid image URL.'
  );
});
