export type ScreenId =
  | '00-dashboard'
  | '01-available'
  | '02-buy'
  | '04-purchase-success'
  | '05-payment-failed'
  | '06-active'
  | '07-active-details'
  | '08-share'
  | '09-linked-recipient'
  | '10-inactive-used'
  | '11-used-details'
  | '12-checkout-enter'
  | '13-checkout-partial'
  | '14-checkout-full'
  | '15-service-payment-success'
  | '16-checkout-eligibility-error'
  | '17-checkout-insufficient-balance'
  | '18-empty-active'
  | '19-gift-select'
  | '20-gift-transfer'
  | '21-gift-success'
  | '22-gift-failed'
  | '23-cn-landing'
  | '24-product-detail'
  | '25-double-december'
  | '26-deals-directory'
  | '27-advertise'
  | '28-how-to-list'
  | '29-shared-history'
  | '30-club-connect'
  | '31-connect-crm'
  | '32-gift-card-dashboard';

export type CardTheme = 'green' | 'peach' | 'dark';

export type CardColorVariant =
  | 'original'
  | 'green'
  | 'peach'
  | 'dark'
  | 'blue'
  | 'gold';

export type CardArtStyle =
  | 'celebration'
  | 'gift'
  | 'bouquet'
  | 'lagos'
  | 'ankara'
  | 'fireworks';

export interface Denomination {
  amount: number;
  label: string;
  theme: CardTheme;
  artStyle: CardArtStyle;
  occasion: string;
  colorVariant?: CardColorVariant;
  imageUrl?: string;
  lightText?: boolean;
}

export interface PaymentHistoryItem {
  date: string;
  service: string;
  deduction: number;
  balanceAfter: number;
}

export interface TransferDetails {
  recipientEmail: string;
  recipientName?: string;
  message?: string;
  transferredAmount: number;
  remainingSenderBalance: number;
  generatedCode?: string;
  isPartialSplit: boolean;
  reference: string;
  transferredDate: string;
}

export type PurchaseRecipientType = 'self' | 'other';

export interface CheckoutOrder {
  title: string;
  category: string;
  orderId: string;
  vendor: string;
  total: number;
  purchasedFor: PurchaseRecipientType;
  recipientEmail?: string;
  giftNote?: string;
  productSlug?: string;
}

export interface SharedGiftHistoryItem {
  id: string;
  date: string;
  type: 'full-transfer' | 'partial-split' | 'purchased-gift';
  cardCode: string;
  sourceCardCode?: string;
  amount: number;
  recipientName?: string;
  recipientEmail?: string;
  message?: string;
  shareableLink?: string;
  reference: string;
  status: 'Sent' | 'Redeemed' | 'Ready to claim';
}

export interface GiftCardItem {
  id: string;
  code: string;
  initialValue: number;
  currentBalance: number;
  purchasedDate: string;
  firstRedeemedDate?: string;
  lastUsedDate?: string;
  status: 'unredeemed' | 'linked' | 'used';
  theme: CardTheme;
  artStyle?: CardArtStyle;
  colorVariant?: CardColorVariant;
  purchasedFor?: PurchaseRecipientType;
  recipientName?: string;
  recipientEmail?: string;
  giftNote?: string;
  shareableLink?: string;
  history: PaymentHistoryItem[];
  transferDetails?: TransferDetails;
}
