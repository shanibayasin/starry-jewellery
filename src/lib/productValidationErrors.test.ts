import assert from 'node:assert/strict';
import test from 'node:test';
import { productUpdateSchema } from './validators';
import { formatProductValidationIssues } from './productValidationErrors';

test('formats every product validation issue by field', () => {
  assert.deepEqual(
    formatProductValidationIssues(
      [
        { path: ['price'], message: 'Price must be positive.' },
        { path: ['images', 0], message: 'Image host is not allowed.' },
      ],
      'Invalid product update fields.'
    ),
    {
      error: 'price: Price must be positive.; images.0: Image host is not allowed.',
      fieldErrors: {
        price: ['Price must be positive.'],
        'images.0': ['Image host is not allowed.'],
      },
    }
  );
});

test('returns all update validation errors in the response shown by the admin form', () => {
  const parsed = productUpdateSchema.safeParse({ price: 0, images: [] });
  assert.equal(parsed.success, false);
  if (parsed.success) return;

  const response = formatProductValidationIssues(
    parsed.error.issues,
    'Invalid product update fields.'
  );
  assert.match(response.error, /price: Price in PKR must be greater than 0/);
  assert.match(response.error, /images: At least one product image URL is required/);
});
