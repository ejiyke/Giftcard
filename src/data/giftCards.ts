import type {
  CardColorVariant,
  Denomination,
  GiftCardItem,
  ScreenId,
  SharedGiftHistoryItem,
} from '../types/giftCard';

export const COLOR_VARIANTS: {
  id: CardColorVariant;
  label: string;
  swatch: string;
}[] = [
  { id: 'original', label: 'Original', swatch: '#fa84be' },
  { id: 'green', label: 'CN Green', swatch: '#35bb25' },
  { id: 'peach', label: 'Warm Peach', swatch: '#ef8c37' },
  { id: 'dark', label: 'Obsidian', swatch: '#010817' },
  { id: 'blue', label: 'Royal Blue', swatch: '#3b6cf7' },
  { id: 'gold', label: 'Lagos Gold', swatch: '#f6d34a' },
];

export const DENOMINATIONS: Denomination[] = [
  { amount: 5000, label: '₦5,000', theme: 'green', artStyle: 'celebration', occasion: 'Cheers & Celebration' },
  { amount: 10000, label: '₦10,000', theme: 'peach', artStyle: 'gift', occasion: 'Thoughtful Gift' },
  { amount: 20000, label: '₦20,000', theme: 'dark', artStyle: 'bouquet', occasion: 'Special Moments' },
  { amount: 25000, label: '₦25,000', theme: 'green', artStyle: 'lagos', occasion: 'Lagos Express' },
  { amount: 50000, label: '₦50,000', theme: 'peach', artStyle: 'ankara', occasion: 'Ankara & Style' },
  { amount: 100000, label: '₦100,000', theme: 'dark', artStyle: 'fireworks', occasion: 'Grand Fireworks' },
];

export const INITIAL_ACTIVE_CARDS: GiftCardItem[] = [
  {
    id: 'CN-7K9M-4P2X',
    code: 'CN-7K9M-4P2X',
    initialValue: 25000,
    currentBalance: 15000,
    purchasedDate: '12 Nov 2026',
    firstRedeemedDate: '19 Nov 2026',
    status: 'linked',
    theme: 'dark',
    artStyle: 'fireworks',
    history: [
      {
        date: '22 Nov 2026',
        service: 'Quote Request service',
        deduction: 5000,
        balanceAfter: 15000,
      },
      {
        date: '19 Nov 2026',
        service: 'Business listing',
        deduction: 5000,
        balanceAfter: 20000,
      },
    ],
  },
  {
    id: 'CN-8R3D-6T5W',
    code: 'CN-8R3D-6T5W',
    initialValue: 25000,
    currentBalance: 25000,
    purchasedDate: '25 Nov 2026',
    status: 'unredeemed',
    theme: 'green',
    artStyle: 'lagos',
    history: [],
  },
];

export const INITIAL_USED_CARDS: GiftCardItem[] = [
  {
    id: 'CN-2N8B-5L7Q',
    code: 'CN-2N8B-5L7Q',
    initialValue: 10000,
    currentBalance: 0,
    purchasedDate: '02 Nov 2026',
    lastUsedDate: '18 Nov 2026',
    status: 'used',
    theme: 'peach',
    artStyle: 'gift',
    history: [
      {
        date: '18 Nov 2026',
        service: 'Quote Request service',
        deduction: 6000,
        balanceAfter: 0,
      },
      {
        date: '10 Nov 2026',
        service: 'Business listing',
        deduction: 4000,
        balanceAfter: 6000,
      },
    ],
  },
];

export const INITIAL_SHARED_HISTORY: SharedGiftHistoryItem[] = [
  {
    id: 'SH-01',
    date: '05 Dec 2026',
    type: 'partial-split',
    cardCode: 'CN-4M2P-9X1K',
    sourceCardCode: 'CN-7K9M-4P2X',
    amount: 5000,
    recipientName: 'Tunde Bakare',
    recipientEmail: 'tunde.bakare@example.com',
    message: 'Enjoy this on Connect Nigeria Quote Request!',
    shareableLink: 'https://giftcard-three-ivory.vercel.app/gift-cards/share?code=CN-4M2P-9X1K',
    reference: 'TRF-051226-4102',
    status: 'Sent',
  },
  {
    id: 'SH-02',
    date: '28 Nov 2026',
    type: 'full-transfer',
    cardCode: 'CN-9P6L-3V8J',
    amount: 10000,
    recipientName: 'Adaeze Nwosu',
    recipientEmail: 'adaeze.nwosu@example.com',
    message: 'Happy birthday Adaeze! 🎉',
    shareableLink: 'https://giftcard-three-ivory.vercel.app/gift-cards/share?code=CN-9P6L-3V8J',
    reference: 'TRF-281126-8821',
    status: 'Redeemed',
  },
];

export const SCREEN_LIST: { id: ScreenId; code: string; label: string }[] = [
  { id: '23-cn-landing', code: '00', label: 'Connect Nigeria Home (Landing)' },
  { id: '24-product-detail', code: '00b', label: 'Product Detail Page' },
  { id: '25-double-december', code: '00c', label: 'Double December Sale (/double)' },
  { id: '26-deals-directory', code: '00d', label: 'Deals Directory (/deals)' },
  { id: '27-advertise', code: '00e', label: 'Advertise Platform (/advertise)' },
  { id: '28-how-to-list', code: '00f', label: 'How-To List Guides (/guides)' },
  { id: '30-club-connect', code: '00g', label: 'ClubConnect (/club-connect)' },
  { id: '31-connect-crm', code: '00h', label: 'ConnectCRM (/connect-crm)' },
  { id: '00-dashboard', code: '00i', label: 'User Dashboard' },
  { id: '01-available', code: '01', label: 'Gift Cards Landing (/gift-cards)' },
  { id: '32-gift-card-dashboard', code: '01b', label: 'Gift Card Dashboard (/gift-cards/dashboard)' },
  { id: '02-buy', code: '02', label: 'Buy a gift card' },
  { id: '04-purchase-success', code: '04', label: 'Purchase successful' },
  { id: '05-payment-failed', code: '05', label: 'Payment unsuccessful' },
  { id: '06-active', code: '06', label: 'Active' },
  { id: '07-active-details', code: '07', label: 'Active card details' },
  { id: '08-share', code: '08', label: 'Share a gift card' },
  { id: '09-linked-recipient', code: '09', label: 'Card linked to recipient' },
  { id: '10-inactive-used', code: '10', label: 'Inactive/Used' },
  { id: '11-used-details', code: '11', label: 'Used card details' },
  { id: '12-checkout-enter', code: '12', label: 'Checkout — Enter card' },
  { id: '13-checkout-partial', code: '13', label: 'Checkout — Partial' },
  { id: '14-checkout-full', code: '14', label: 'Checkout — Full' },
  { id: '15-service-payment-success', code: '15', label: 'Service payment success' },
  { id: '16-checkout-eligibility-error', code: '16', label: 'Checkout — Eligibility error' },
  { id: '17-checkout-insufficient-balance', code: '17', label: 'Checkout — Insufficient' },
  { id: '18-empty-active', code: '18', label: 'Empty active' },
  { id: '19-gift-select', code: '19', label: 'Gift — Select card' },
  { id: '20-gift-transfer', code: '20', label: 'Gift — Transfer ownership' },
  { id: '21-gift-success', code: '21', label: 'Gift — Transfer successful' },
  { id: '22-gift-failed', code: '22', label: 'Gift — Transfer failed' },
  { id: '29-shared-history', code: '23', label: 'Shared History' },
];

export const SCREEN_PATHS: Record<ScreenId, string> = {
  '00-dashboard': '/dashboard',
  '01-available': '/gift-cards',
  '02-buy': '/gift-cards/buy',
  '04-purchase-success': '/gift-cards/purchase-success',
  '05-payment-failed': '/gift-cards/payment-failed',
  '06-active': '/gift-cards/active',
  '07-active-details': '/gift-cards/active/details',
  '08-share': '/gift-cards/share',
  '09-linked-recipient': '/gift-cards/active/linked',
  '10-inactive-used': '/gift-cards/used',
  '11-used-details': '/gift-cards/used/details',
  '12-checkout-enter': '/checkout',
  '13-checkout-partial': '/checkout/partial',
  '14-checkout-full': '/checkout/full',
  '15-service-payment-success': '/checkout/success',
  '16-checkout-eligibility-error': '/checkout/eligibility-error',
  '17-checkout-insufficient-balance': '/checkout/insufficient-balance',
  '18-empty-active': '/gift-cards/active/empty',
  '19-gift-select': '/gift-cards/gift',
  '20-gift-transfer': '/gift-cards/gift/transfer',
  '21-gift-success': '/gift-cards/gift/success',
  '22-gift-failed': '/gift-cards/gift/failed',
  '23-cn-landing': '/',
  '24-product-detail': '/product',
  '25-double-december': '/double',
  '26-deals-directory': '/deals',
  '27-advertise': '/advertise',
  '28-how-to-list': '/guides/how-to-list',
  '29-shared-history': '/gift-cards/shared-history',
  '30-club-connect': '/club-connect',
  '31-connect-crm': '/connect-crm',
  '32-gift-card-dashboard': '/gift-cards/dashboard',
};

const PATH_TO_SCREEN: Record<string, ScreenId> = Object.fromEntries(
  (Object.entries(SCREEN_PATHS) as [ScreenId, string][]).map(([screen, path]) => [
    path,
    screen,
  ])
);

export function getPathFromScreen(screen: ScreenId): string {
  return SCREEN_PATHS[screen] || '/';
}

export function getScreenFromPath(pathname: string): ScreenId {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/home') return '23-cn-landing';
  return PATH_TO_SCREEN[normalized] || '23-cn-landing';
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}
