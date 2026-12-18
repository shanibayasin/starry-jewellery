import type { FaqAnswerLink, FaqCategory, FaqContent, FaqQuestion } from '@/types/faq';

const categories: FaqCategory[] = [
  { id: 'general', name: 'General', displayOrder: 1, isActive: true },
];

const link = (label: string, href: string): FaqAnswerLink => ({ label, href });

function question(
  id: string,
  categoryId: string,
  displayOrder: number,
  text: string,
  answer: string,
  links: FaqAnswerLink[],
  needsConfiguration = false
): FaqQuestion {
  return {
    id,
    categoryId,
    displayOrder,
    question: text,
    answer,
    links,
    isActive: true,
    needsConfiguration,
  };
}

const questions: FaqQuestion[] = [
  question(
    'can-i-order-online',
    'general',
    1,
    'Can I order online in Pakistan?',
    'Yes. Shop Starry artificial jewellery online with delivery available across Pakistan.',
    [link('Shop jewellery', '/shop')]
  ),
  question(
    'what-jewellery-can-i-shop',
    'general',
    2,
    'What jewellery can I shop?',
    'Shop necklace sets, earrings, bangles, rings, bracelets and many other collections.',
    [
      link('necklace sets', '/category/necklace-set'),
      link('earrings', '/category/earrings'),
      link('bangles', '/category/bangles'),
      link('rings', '/category/rings'),
      link('bracelets', '/category/bracelets'),
    ]
  ),
  question(
    'bridal-jewellery',
    'general',
    3,
    'Do you have bridal jewellery?',
    'Yes. Explore our bridal jewellery sets for wedding and formal looks.',
    [link('bridal jewellery sets', '/collections/bridal-atelier')]
  ),
  question(
    'eid-weddings',
    'general',
    4,
    'Jewellery for Eid and weddings?',
    'Yes. Browse our jewellery collections for weddings, parties, Eid and other celebrations.',
    [link('jewellery collections', '/shop')]
  ),
  question(
    'care-for-jewellery',
    'general',
    5,
    'How do I care for my jewellery?',
    'Artificial jewellery can retain its finish with proper care. Keep it dry and away from perfume, water, sweat and chemicals, then store each piece separately after use.',
    []
  ),
  question(
    'chains-long-malas',
    'general',
    6,
    'Do you have chains and long malas?',
    'Yes. Shop chains, long malas and layered necklace sets for casual and formal wear.',
    [link('chains', '/category/chains'), link('long malas', '/category/long-malas')]
  ),
  question(
    'anklets-bracelets',
    'general',
    7,
    'Are anklets and bracelets available?',
    'Yes. Explore anklets and bracelets in a range of designs.',
    [link('anklets', '/category/anklets'), link('bracelets', '/category/bracelets')]
  ),
  question(
    'why-shop-with-starry',
    'general',
    8,
    'Why shop with Starry?',
    'Yes. Order through the official Starry website. Founded in 2009 and featured on Shark Tank Pakistan, Starry serves customers online and through stores across Pakistan.',
    [link('Shark Tank Pakistan', 'https://www.sharktankpakistan.com.pk'), link('Pakistan', '/')]
  ),
  question(
    'where-are-your-stores',
    'general',
    9,
    'Where are your stores?',
    'Starry has retail stores in Karachi, Quetta, Islamabad and Faisalabad. See the outlet page for current addresses and hours.',
    [link('outlet page', '/outlets')]
  ),
  question(
    'ship-internationally',
    'general',
    10,
    'Do you ship internationally?',
    'International shipping is available to supported destinations. Check the available shipping and payment options at checkout, or contact support before placing your order.',
    []
  ),
];

export const DEFAULT_FAQ_CONTENT: FaqContent = {
  title: 'Frequently Asked Questions',
  subtitle: 'Products, delivery and shopping with Starry.',
  categories,
  questions,
};
