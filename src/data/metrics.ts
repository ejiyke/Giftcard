export interface GiftCardMetrics {
  cardsPurchased: number;
  purchaseRevenue: number;
  totalValueRedeemed: number;
  failedRedemptionAttempts: number;
  partialSharesCompleted: number;
}

export const INITIAL_METRICS: GiftCardMetrics = {
  cardsPurchased: 3,
  purchaseRevenue: 60000,
  totalValueRedeemed: 20000,
  failedRedemptionAttempts: 0,
  partialSharesCompleted: 0,
};

export const LOCKED_OTHER_USER_CODES = ['CN-LOCK-9999'] as const;
