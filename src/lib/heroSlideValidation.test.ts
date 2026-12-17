import assert from 'node:assert/strict';
import test from 'node:test';
import {
  heroSlideInputSchema,
  heroSlideUpdateSchema,
} from './heroSlideValidation';

const image = 'https://res.cloudinary.com/demo/image/upload/hero.jpg';

test('hero slide input uses responsive defaults and accepts independent custom areas', () => {
  const parsed = heroSlideInputSchema.parse({
    image,
    desktopWidth: 1600,
    desktopHeight: 700,
    mobileWidth: 420,
    mobileHeight: 680,
  });

  assert.equal(parsed.desktopWidth, 1600);
  assert.equal(parsed.desktopHeight, 700);
  assert.equal(parsed.mobileWidth, 420);
  assert.equal(parsed.mobileHeight, 680);
});

test('legacy hero slide input receives responsive area defaults', () => {
  const parsed = heroSlideInputSchema.parse({ image });

  assert.equal(parsed.desktopWidth, 1600);
  assert.equal(parsed.desktopHeight, 900);
  assert.equal(parsed.mobileWidth, 400);
  assert.equal(parsed.mobileHeight, 225);
});

test('hero slide input accepts an optional mobile image and allows clearing it', () => {
  const mobileImage = 'https://res.cloudinary.com/demo/image/upload/hero-mobile.jpg';
  const parsed = heroSlideInputSchema.parse({
    image,
    mobileImage,
    mobileImagePosition: 'center top',
  });
  const cleared = heroSlideUpdateSchema.parse({ mobileImage: '' });

  assert.equal(parsed.mobileImage, mobileImage);
  assert.equal(parsed.mobileImagePosition, 'center top');
  assert.equal(cleared.mobileImage, '');
});

test('hero slide APIs reject unreasonable image-area ratios', () => {
  const createResult = heroSlideInputSchema.safeParse({
    image,
    mobileWidth: 8192,
    mobileHeight: 100,
  });
  const updateResult = heroSlideUpdateSchema.safeParse({
    desktopWidth: 8192,
    desktopHeight: 100,
  });
  const partialAreaResult = heroSlideUpdateSchema.safeParse({ mobileWidth: 800 });

  assert.equal(createResult.success, false);
  assert.equal(updateResult.success, false);
  assert.equal(partialAreaResult.success, false);
});
