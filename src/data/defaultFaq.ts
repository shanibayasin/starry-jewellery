import type { FaqAnswerLink, FaqCategory, FaqContent, FaqQuestion } from '@/types/faq';

const categories: FaqCategory[] = [
  { id: 'general', name: 'General Questions', displayOrder: 1, isActive: true },
  { id: 'orders-payments', name: 'Orders & Payments', displayOrder: 2, isActive: true },
  { id: 'shipping-delivery', name: 'Shipping & Delivery', displayOrder: 3, isActive: true },
  { id: 'returns-exchanges', name: 'Returns & Exchanges', displayOrder: 4, isActive: true },
  { id: 'jewellery-care', name: 'Jewellery & Product Care', displayOrder: 5, isActive: true },
  { id: 'bridal-wedding', name: 'Bridal & Wedding Collections', displayOrder: 6, isActive: true },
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
    'what-is-starry-jewellery',
    'general',
    1,
    'What is Starry Jewellery?',
    'Starry Jewellery is an online jewellery store with pieces for everyday wear and special occasions. Product materials and options are listed on each product page.',
    [link('About Starry Jewellery', '/about'), link('Our Story', '/our-story'), link('Shop jewellery', '/shop')]
  ),
  question(
    'how-to-place-order',
    'general',
    2,
    'How can I place an order?',
    'Choose a product, select any available options, add it to your bag, and complete checkout with your delivery details. Review your order summary before submitting.',
    [link('How to Order', '/how-to-order'), link('Shop jewellery', '/shop')]
  ),
  question(
    'account-required',
    'general',
    3,
    'Do I need an account to place an order?',
    'You can enter your delivery details at checkout. Creating an account lets you sign in to view orders associated with that account.',
    [link('Create an Account', '/sign-up'), link('Track Your Order', '/track-order')]
  ),
  question(
    'order-through-whatsapp',
    'general',
    4,
    'Can I order through WhatsApp?',
    'An official WhatsApp ordering number has not been configured for Starry Jewellery. Please place orders through the website or contact support for assistance.',
    [link('Contact Support', '/contact')],
    true
  ),
  question(
    'contact-customer-support',
    'general',
    5,
    'How can I contact customer support?',
    'Send your question through the Contact Us page. Include your order number if your question is about an existing order.',
    [link('Contact Support', '/contact')]
  ),
  question(
    'product-stock',
    'general',
    6,
    'Are all products available in stock?',
    'Availability can change. Check the product page and checkout for the latest availability before placing your order.',
    [link('Shop jewellery', '/shop')]
  ),
  question(
    'gift-packaging',
    'general',
    7,
    'Do you offer gift packaging?',
    'Gift packaging options are not currently confirmed in the published store information. Please ask customer support before placing a gift order.',
    [link('Contact Support', '/contact')],
    true
  ),
  question(
    'track-order',
    'orders-payments',
    1,
    'How can I track my order?',
    'Sign in with the account used for your purchase and open Track Your Order to see orders associated with that account.',
    [link('Track Your Order', '/track-order'), link('Sign In', '/sign-in')]
  ),
  question(
    'modify-cancel-order',
    'orders-payments',
    2,
    'Can I modify or cancel my order?',
    'Order change and cancellation terms have not been configured in the published policy. Contact support as soon as possible with your order number; changes cannot be guaranteed once an order is being processed.',
    [link('Contact Support', '/contact'), link('Return & Exchange Policy', '/shipping-returns#returns')],
    true
  ),
  question(
    'accepted-payment-methods',
    'orders-payments',
    3,
    'What payment methods do you accept?',
    'Payment options can depend on the order. The methods available for your purchase are shown during checkout before you submit it.',
    [link('Shop jewellery', '/shop'), link('Terms & Conditions', '/terms')]
  ),
  question(
    'cash-on-delivery',
    'orders-payments',
    4,
    'Is Cash on Delivery available?',
    'Cash on Delivery is offered as a checkout option. Confirm that it is available for your order by checking the payment methods shown at checkout.',
    [link('Checkout', '/checkout')],
    true
  ),
  question(
    'order-confirmation',
    'orders-payments',
    5,
    'Will I receive an order confirmation?',
    'After a successful checkout, the order confirmation page displays your order details. Keep the order number so support can help if you have a question.',
    [link('Track Your Order', '/track-order'), link('Contact Support', '/contact')]
  ),
  question(
    'delayed-order',
    'orders-payments',
    6,
    'What happens if my order is delayed?',
    'Check your latest order status first. If the expected delivery date has passed or the status has not changed, contact support with your order number.',
    [link('Track Your Order', '/track-order'), link('Contact Support', '/contact')]
  ),
  question(
    'deliver-across-pakistan',
    'shipping-delivery',
    1,
    'Do you deliver all over Pakistan?',
    'Checkout currently asks you to select a Pakistani city. If your city is not available in the list, contact support to confirm whether delivery can be arranged.',
    [link('Shipping & Delivery Policy', '/shipping-returns#shipping'), link('Contact Support', '/contact')]
  ),
  question(
    'delivery-time',
    'shipping-delivery',
    2,
    'How long does delivery take?',
    'A confirmed delivery estimate has not been configured in the published policy. Please contact support for an estimate before ordering; the estimate may vary by destination and product availability.',
    [link('Shipping & Delivery Policy', '/shipping-returns#shipping'), link('Contact Support', '/contact')],
    true
  ),
  question(
    'delivery-charges',
    'shipping-delivery',
    3,
    'What are your delivery charges?',
    'Review the delivery charge shown in your checkout order summary before submitting your order. A complete delivery-rate policy still needs to be configured.',
    [link('Shipping & Delivery Policy', '/shipping-returns#shipping')],
    true
  ),
  question(
    'free-delivery',
    'shipping-delivery',
    4,
    'Is free delivery available?',
    'Free-delivery eligibility has not been confirmed in the published policy. The final shipping charge, if any, is shown in your checkout order summary.',
    [link('Shipping & Delivery Policy', '/shipping-returns#shipping'), link('Contact Support', '/contact')],
    true
  ),
  question(
    'international-shipping',
    'shipping-delivery',
    5,
    'Do you offer international shipping?',
    'International delivery is not currently available through checkout, which requests a delivery city in Pakistan. Contact support if you need to ask about a destination outside Pakistan.',
    [link('Shipping & Delivery Policy', '/shipping-returns#shipping'), link('Contact Support', '/contact')]
  ),
  question(
    'track-shipment',
    'shipping-delivery',
    6,
    'How can I track my shipment?',
    'Sign in and review your order status on the Track Your Order page. If you need a courier tracking reference or an update, contact support with your order number.',
    [link('Track Your Order', '/track-order'), link('Contact Support', '/contact')]
  ),
  question(
    'return-policy',
    'returns-exchanges',
    1,
    'What is your return policy?',
    'A complete return policy has not been configured. Contact support before sending an item back so the team can confirm the current options for your order.',
    [link('Return & Exchange Policy', '/shipping-returns#returns'), link('Contact Support', '/contact')],
    true
  ),
  question(
    'exchange-item',
    'returns-exchanges',
    2,
    'Can I exchange an item?',
    'Exchange eligibility and timelines have not been configured in the published policy. Contact support with your order number and item details before sending anything back.',
    [link('Return & Exchange Policy', '/shipping-returns#returns'), link('Contact Support', '/contact')],
    true
  ),
  question(
    'damaged-product',
    'returns-exchanges',
    3,
    'What if I receive a damaged product?',
    'Please stop using the item and contact support promptly. Include your order number and clear photos of the item and its packaging so the team can advise you.',
    [link('Contact Support', '/contact'), link('Return & Exchange Policy', '/shipping-returns#returns')]
  ),
  question(
    'customised-jewellery-return',
    'returns-exchanges',
    4,
    'Can I return customised jewellery?',
    'The policy for customised jewellery has not been configured. Contact support before ordering a customised item to confirm its terms.',
    [link('Contact Support', '/contact'), link('Return & Exchange Policy', '/shipping-returns#returns')],
    true
  ),
  question(
    'exchange-time',
    'returns-exchanges',
    5,
    'How long does an exchange take?',
    'An exchange processing timeline has not been published. Contact support with your order number for guidance on your specific request.',
    [link('Return & Exchange Policy', '/shipping-returns#returns'), link('Contact Support', '/contact')],
    true
  ),
  question(
    'sensitive-skin',
    'jewellery-care',
    1,
    'Is your jewellery suitable for sensitive skin?',
    'Materials and finishes vary by product, so suitability cannot be guaranteed for every wearer. Check the product details and ask support about a specific piece before ordering.',
    [link('Shop jewellery', '/shop'), link('Contact Support', '/contact')],
    true
  ),
  question(
    'care-for-jewellery',
    'jewellery-care',
    2,
    'How should I take care of my jewellery?',
    'Keep pieces away from perfume, lotions, moisture, and household chemicals. After wearing, gently wipe with a soft dry cloth and follow any care details listed for the item.',
    [link('Jewellery Care Guide', '/jewellery-care')]
  ),
  question(
    'jewellery-water',
    'jewellery-care',
    3,
    'Can jewellery be exposed to water?',
    'Unless a product is specifically described as water-resistant, keep it dry. Water, sweat, and cleaning products can affect jewellery finishes.',
    [link('Jewellery Care Guide', '/jewellery-care')]
  ),
  question(
    'store-jewellery',
    'jewellery-care',
    4,
    'How should I store my jewellery?',
    'Store each piece separately in a clean, dry pouch or box. This helps reduce tangling, scratches, and unnecessary contact with moisture.',
    [link('Jewellery Care Guide', '/jewellery-care')]
  ),
  question(
    'product-photo-accuracy',
    'jewellery-care',
    5,
    'Will the actual product look exactly like the pictures?',
    'Product photos show the design, but screen settings and lighting can affect how colours appear. Read the product details and contact support if a particular detail matters to you.',
    [link('Shop jewellery', '/shop'), link('Contact Support', '/contact')]
  ),
  question(
    'adjustable-jewellery-sizes',
    'jewellery-care',
    6,
    'Are jewellery sizes adjustable?',
    'Size options vary by item. Check the product page for the available measurements or options, and ask support if you need help choosing.',
    [link('Shop jewellery', '/shop'), link('Contact Support', '/contact')]
  ),
  question(
    'nikkah-jewellery',
    'bridal-wedding',
    1,
    'Do you offer Nikkah jewellery?',
    'Explore the Bridal Collection for pieces suitable for Nikkah and other wedding occasions. Product availability and included pieces are listed on each product page.',
    [link('Bridal Collection', '/collections/bridal-atelier'), link('Bridal Collection Guide', '/bridal-guide')]
  ),
  question(
    'mehndi-jewellery',
    'bridal-wedding',
    2,
    'Do you have Mehndi jewellery collections?',
    'The Bridal Collection includes occasion pieces that can be styled for Mehndi. Check the current product details for colours, sizes, and included pieces.',
    [link('Bridal Collection', '/collections/bridal-atelier'), link('Bridal Collection Guide', '/bridal-guide')]
  ),
  question(
    'baraat-jewellery',
    'bridal-wedding',
    3,
    'Can I shop Barat jewellery?',
    'Browse the Bridal Collection for statement pieces suitable for Barat looks. The live collection shows the designs currently available.',
    [link('Bridal Collection', '/collections/bridal-atelier'), link('Bridal Collection Guide', '/bridal-guide')]
  ),
  question(
    'walima-jewellery',
    'bridal-wedding',
    4,
    'Do you have Walima jewellery?',
    'Explore the Bridal Collection for formal occasion jewellery and check each product page for current availability.',
    [link('Bridal Collection', '/collections/bridal-atelier'), link('Bridal Collection Guide', '/bridal-guide')]
  ),
  question(
    'complete-bridal-sets',
    'bridal-wedding',
    5,
    'Can I buy complete bridal jewellery sets?',
    'Some product listings are complete sets and others are individual pieces. Review the product description for exactly what is included before ordering.',
    [link('Bridal Collection', '/collections/bridal-atelier'), link('Jewellery Sets', '/category/jewelry-sets')]
  ),
  question(
    'matching-jewellery-sets',
    'bridal-wedding',
    6,
    'Do you offer matching jewellery sets?',
    'Matching sets are available when shown in the current collection. Product pages describe the pieces included in each set.',
    [link('Jewellery Sets', '/category/jewelry-sets'), link('Shop jewellery', '/shop')]
  ),
];

export const DEFAULT_FAQ_CONTENT: FaqContent = {
  title: 'Frequently Asked Questions',
  subtitle: 'Find answers about shopping, orders, delivery and jewellery care at Starry Jewellery.',
  categories,
  questions,
};
