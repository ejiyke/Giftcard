import { useState } from 'react';
import dialogClose from '../assets/club-connect/dialog-close.svg';
import dialogInfo from '../assets/club-connect/dialog-info.svg';
import dialogWallet from '../assets/club-connect/dialog-wallet.svg';
import successCheck from '../assets/success-check.svg';
import { formatNaira } from '../data/giftCards';
import { LOCKED_OTHER_USER_CODES } from '../data/metrics';
import type { GiftCardItem, PurchaseRecipientType, ScreenId } from '../types/giftCard';

interface PaymentBreakdownModalProps {
  planName: string;
  subtotal: number;
  purchasedFor: PurchaseRecipientType;
  recipientEmail?: string;
  activeCards: GiftCardItem[];
  usedCards: GiftCardItem[];
  onConfirmGiftCardPayment: (code: string, deductionAmount: number, serviceTitle: string) => void;
  onRecordFailedRedemption: () => void;
  onNavigate: (screen: ScreenId) => void;
  onClose: () => void;
}

function formatNairaDec(amount: number): string {
  return `₦${amount.toLocaleString('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function PaymentBreakdownModal({
  planName,
  subtotal,
  purchasedFor,
  recipientEmail,
  activeCards,
  usedCards,
  onConfirmGiftCardPayment,
  onRecordFailedRedemption,
  onNavigate,
  onClose,
}: PaymentBreakdownModalProps) {
  // Gift card payment state
  const [giftCodeInput, setGiftCodeInput] = useState('');
  const [appliedCard, setAppliedCard] = useState<GiftCardItem | null>(null);
  const [giftAmountInput, setGiftAmountInput] = useState('');
  const [giftError, setGiftError] = useState<string | null>(null);

  // Discount & referral state
  const [discountInput, setDiscountInput] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [discountMessage, setDiscountMessage] = useState<string | null>(null);
  const [referralInput, setReferralInput] = useState('');
  const [referralApplied, setReferralApplied] = useState<string | null>(null);
  const [usePoints, setUsePoints] = useState(false);

  // Completion state
  const [paymentDone, setPaymentDone] = useState(false);
  const [paidGiftCardAmount, setPaidGiftCardAmount] = useState(0);
  const [paidRemainingAmount, setPaidRemainingAmount] = useState(0);

  const afterDiscount = Math.max(0, subtotal - discountAmount);

  const parseAmount = (val: string) => {
    const n = Number(val.replace(/[^\d]/g, ''));
    return Number.isNaN(n) ? 0 : n;
  };

  const maxGiftUsable = appliedCard ? Math.min(appliedCard.currentBalance, afterDiscount) : 0;
  const rawGiftAmount = appliedCard ? parseAmount(giftAmountInput) : 0;
  const giftDeduction = appliedCard ? Math.min(Math.max(0, rawGiftAmount), maxGiftUsable) : 0;
  const totalPayable = Math.max(0, afterDiscount - giftDeduction);

  const handleApplyGiftCard = (overrideCode?: string) => {
    const code = (overrideCode ?? giftCodeInput).trim().toUpperCase();
    setGiftCodeInput(code);
    if (!code) {
      setGiftError('Enter a Connect Nigeria gift card code.');
      return;
    }
    if ((LOCKED_OTHER_USER_CODES as readonly string[]).includes(code)) {
      setGiftError('This gift card is already linked to another user and cannot be redeemed.');
      onRecordFailedRedemption();
      return;
    }
    const foundActive = activeCards.find((c) => c.code.toUpperCase() === code);
    if (!foundActive || foundActive.currentBalance <= 0) {
      const foundUsed = usedCards.find((c) => c.code.toUpperCase() === code);
      setGiftError(
        foundUsed
          ? 'This gift card has a ₦0 balance and is marked Inactive/Used.'
          : 'Invalid gift card code. Check the code and try again.'
      );
      onRecordFailedRedemption();
      return;
    }
    setGiftError(null);
    setAppliedCard(foundActive);
    const suggested = Math.min(foundActive.currentBalance, afterDiscount);
    setGiftAmountInput(suggested.toLocaleString('en-NG'));
  };

  const handleApplyDiscount = () => {
    const code = discountInput.trim().toUpperCase();
    if (!code) return;
    if (code === 'CN501OFF' || code === 'DOUBLE10') {
      const off = Math.round(subtotal * 0.1);
      setDiscountAmount(off);
      setDiscountMessage(`Code ${code} applied (−${formatNaira(off)})`);
    } else {
      setDiscountAmount(0);
      setDiscountMessage('Invalid discount code. Try CN501OFF.');
    }
  };

  const handleApplyReferral = () => {
    if (referralInput.trim()) {
      setReferralApplied(referralInput.trim());
    }
  };

  const handleCompletePayment = () => {
    if (appliedCard && giftDeduction > 0) {
      onConfirmGiftCardPayment(appliedCard.code, giftDeduction, `ClubConnect — ${planName}`);
    }
    setPaidGiftCardAmount(giftDeduction);
    setPaidRemainingAmount(totalPayable);
    setPaymentDone(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-breakdown-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-[16px]"
    >
      <div className="bg-[#fafafa] w-full max-w-[672px] max-h-[92vh] rounded-[12px] shadow-2xl flex flex-col overflow-hidden font-archivo">
        {/* Header (Figma node 954:2353) */}
        <div className="bg-white px-[24px] sm:px-[40px] pt-[28px] pb-[20px] border-b border-[#f3f4f6] shrink-0">
          <div className="flex items-center justify-between pb-[14px]">
            <div className="size-[40px] rounded-full bg-[#96d700]/15 flex items-center justify-center">
              <img src={dialogWallet} alt="" width={20} height={20} />
            </div>
            <button
              type="button"
              onClick={onClose}
              className="size-[32px] rounded-full hover:bg-[#f3f4f6] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close payment breakdown"
            >
              <img src={dialogClose} alt="Close" width={18} height={18} />
            </button>
          </div>
          <h2
            id="payment-breakdown-title"
            className="font-bold text-[22px] leading-[30px] text-[#1a1a1a]"
          >
            {paymentDone ? 'Payment confirmed' : 'Payment breakdown'}
          </h2>
          <p className="mt-[4px] text-[14px] text-[#8a8a8a]">
            {paymentDone
              ? 'Your ClubConnect membership payment was successful.'
              : 'Review your order, apply a gift card, then pay securely with Paystack.'}
          </p>
        </div>

        {/* Body */}
        {paymentDone ? (
          <div className="p-[28px] sm:p-[40px] flex flex-col items-center text-center gap-[18px] overflow-y-auto">
            <img src={successCheck} alt="Payment successful" className="size-[56px]" />
            <h3 className="font-bold text-[24px] text-[#1a1a1a]">
              {formatNairaDec(afterDiscount)} paid successfully
            </h3>
            <p className="text-[14px] text-[#6b6b6b] max-w-[440px]">
              {purchasedFor === 'other'
                ? recipientEmail
                  ? `We’ve sent the ${planName} gift activation to ${recipientEmail}.`
                  : `Your ${planName} gift is ready to share.`
                : `Your ${planName} is now active in your Connect Nigeria dashboard.`}
            </p>

            <div className="w-full bg-white border border-[#f3f4f6] rounded-[16px] p-[20px] flex flex-col gap-[10px] text-left text-[14px]">
              <div className="flex justify-between">
                <span className="text-[#6b6b6b]">Plan</span>
                <span className="font-bold text-[#1a1a1a]">{planName}</span>
              </div>
              {paidGiftCardAmount > 0 && appliedCard && (
                <div className="flex justify-between">
                  <span className="text-[#6b6b6b]">Gift card ({appliedCard.code})</span>
                  <span className="font-bold text-[#1b7a10]">
                    −{formatNairaDec(paidGiftCardAmount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#6b6b6b]">Paid via Paystack</span>
                <span className="font-bold text-[#1a1a1a]">
                  {formatNairaDec(paidRemainingAmount)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-[12px] pt-[8px] w-full">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('00-dashboard');
                }}
                className="h-[48px] px-[24px] rounded-[12px] bg-[#1b7a10] hover:bg-[#166b0d] text-white font-bold text-[15px] cursor-pointer"
              >
                Go to Dashboard
              </button>
              {paidGiftCardAmount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('06-active');
                  }}
                  className="h-[48px] px-[24px] rounded-[12px] bg-white border border-[#d0d5dd] text-[#1a1a1a] font-semibold text-[15px] hover:bg-[#f9fafb] cursor-pointer"
                >
                  View Gift Card Balance
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-[20px] sm:px-[40px] py-[24px] flex flex-col gap-[20px]">
              {/* 1. Order Summary (Figma node 955:2537) */}
              <div className="bg-white border border-[#f3f4f6] rounded-[16px] p-[22px] flex flex-col gap-[12px]">
                <h3 className="font-semibold text-[12px] tracking-[0.325px] uppercase text-[#8a8a8a]">
                  Order Summary
                </h3>
                <div className="flex items-center justify-between gap-[16px]">
                  <span className="font-bold text-[16px] text-[#1a1a1a]">{planName}</span>
                  <span className="font-bold text-[16px] text-[#1a1a1a] shrink-0">
                    {formatNairaDec(subtotal)}
                  </span>
                </div>
                {purchasedFor === 'other' && (
                  <p className="text-[13px] text-[#1b7a10] font-medium">
                    🎁 Gift for: {recipientEmail || 'Another user'}
                  </p>
                )}
              </div>

              {/* 2. Pay with Gift Card (Added feature matching Figma card design) */}
              <div className="bg-white border border-[#96d700]/45 rounded-[16px] p-[22px] flex flex-col gap-[12px]">
                <div className="flex items-center justify-between gap-[8px]">
                  <h3 className="font-semibold text-[12px] tracking-[0.325px] uppercase text-[#1b7a10]">
                    Pay with Gift Card
                  </h3>
                  <span className="rounded-full bg-[#eef8ec] px-[10px] py-[2px] text-[11px] font-bold text-[#1b7a10]">
                    Full or partial balance
                  </span>
                </div>
                <p className="text-[14px] text-[#6b6b6b]">
                  Enter a Connect Nigeria gift card code to deduct from your total payable.
                </p>

                {!appliedCard ? (
                  <>
                    <div className="flex flex-col sm:flex-row gap-[10px]">
                      <input
                        type="text"
                        value={giftCodeInput}
                        onChange={(e) => {
                          setGiftCodeInput(e.target.value);
                          if (giftError) setGiftError(null);
                        }}
                        placeholder="e.g. CN-8R3D-6T5W"
                        className="flex-1 h-[46px] rounded-[12px] border border-[#e5e7eb] px-[16px] text-[14px] text-[#1a1a1a] placeholder:text-[#b0b0b0] outline-none focus:border-[#1b7a10]"
                      />
                      <button
                        type="button"
                        onClick={() => handleApplyGiftCard()}
                        className="h-[46px] px-[24px] rounded-[12px] bg-[#1b7a10] hover:bg-[#166b0d] text-white font-bold text-[14px] transition-colors cursor-pointer shrink-0"
                      >
                        Apply
                      </button>
                    </div>

                    {activeCards.length > 0 && (
                      <div className="flex flex-wrap items-center gap-[8px] pt-[2px]">
                        <span className="text-[12px] text-[#8a8a8a]">Your active cards:</span>
                        {activeCards.slice(0, 2).map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => handleApplyGiftCard(c.code)}
                            className="rounded-full bg-[#f4f7f1] hover:bg-[#d7f1d3] border border-[#cde8c8] px-[10px] py-[4px] text-[12px] font-semibold text-[#1b7a10] cursor-pointer transition-colors"
                          >
                            {c.code} ({formatNaira(c.currentBalance)})
                          </button>
                        ))}
                      </div>
                    )}

                    {giftError && (
                      <p className="text-[13px] font-medium text-[#bf5933]">{giftError}</p>
                    )}
                  </>
                ) : (
                  <div className="rounded-[12px] bg-[#eef8ec] border border-[#cde8c8] p-[16px] flex flex-col gap-[12px]">
                    <div className="flex items-center justify-between gap-[10px]">
                      <div>
                        <p className="text-[14px] font-bold text-[#1a1a1a]">
                          ✓ {appliedCard.code} applied
                        </p>
                        <p className="text-[12.5px] text-[#1b7a10]">
                          Available balance: {formatNaira(appliedCard.currentBalance)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setAppliedCard(null);
                          setGiftAmountInput('');
                          setGiftCodeInput('');
                        }}
                        className="text-[13px] font-semibold text-[#6b6b6b] hover:text-[#1a1a1a] underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[8px]">
                      <label className="text-[13px] font-medium text-[#1a1a1a]">
                        Amount to use from gift card (₦)
                      </label>
                      <input
                        type="text"
                        value={giftAmountInput}
                        onChange={(e) => setGiftAmountInput(e.target.value)}
                        className="w-full sm:w-[160px] h-[40px] rounded-[10px] bg-white border border-[#cde8c8] px-[12px] text-[14px] font-bold text-[#1a1a1a] outline-none focus:border-[#1b7a10]"
                      />
                    </div>

                    <p className="text-[12px] text-[#4f5a52]">
                      Balance after payment:{' '}
                      <span className="font-semibold text-[#1a1a1a]">
                        {formatNaira(Math.max(0, appliedCard.currentBalance - giftDeduction))}
                      </span>
                    </p>
                  </div>
                )}
              </div>

              {/* 3. Discount Code (Figma node 955:2545) */}
              <div className="bg-white border border-[#f3f4f6] rounded-[16px] p-[22px] flex flex-col gap-[10px]">
                <h3 className="font-semibold text-[12px] tracking-[0.3px] uppercase text-[#6b6b6b]">
                  Discount Code
                </h3>
                <p className="text-[14px] text-[#6b6b6b]">
                  Have a discount code? Enter it below to get money off your order.
                </p>
                <div className="flex flex-col sm:flex-row gap-[10px] pt-[2px]">
                  <input
                    type="text"
                    value={discountInput}
                    onChange={(e) => setDiscountInput(e.target.value)}
                    placeholder="e.g CN501OFF"
                    className="flex-1 h-[44px] rounded-[12px] border border-[#f3f4f6] bg-[#fafafa] px-[16px] text-[14px] text-[#1a1a1a] placeholder:text-[#b0b0b0] outline-none focus:border-[#96d700]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyDiscount}
                    className={`h-[44px] px-[24px] rounded-[12px] font-semibold text-[14px] transition-colors cursor-pointer shrink-0 ${
                      discountInput.trim()
                        ? 'bg-[#1b7a10] text-white hover:bg-[#166b0d]'
                        : 'bg-[#96d700]/40 text-[#4f5a52]'
                    }`}
                  >
                    Apply
                  </button>
                </div>
                {discountMessage && (
                  <p className="text-[13px] font-medium text-[#1b7a10]">{discountMessage}</p>
                )}
              </div>

              {/* 4. Referral (Figma node 955:2556) */}
              <div className="bg-white border border-[#f3f4f6] rounded-[16px] p-[22px] flex flex-col gap-[10px]">
                <h3 className="font-semibold text-[13px] tracking-[0.325px] uppercase text-[#8a8a8a]">
                  Referral
                </h3>
                <p className="text-[14px] text-[#6b6b6b]">
                  Were you referred by someone? Enter their referral link or username.
                </p>
                <div className="flex flex-col sm:flex-row gap-[10px]">
                  <input
                    type="text"
                    value={referralInput}
                    onChange={(e) => setReferralInput(e.target.value)}
                    placeholder="Enter referral code"
                    className="flex-1 h-[48px] rounded-[12px] border-[1.6px] border-[#96d700]/40 bg-white px-[16px] text-[14px] text-[#1a1a1a] placeholder:text-[#b0b0b0] outline-none focus:border-[#1b7a10]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyReferral}
                    className={`h-[48px] px-[24px] rounded-[12px] font-bold text-[14px] text-white transition-colors cursor-pointer shrink-0 ${
                      referralInput.trim()
                        ? 'bg-[#1b7a10] hover:bg-[#166b0d]'
                        : 'bg-[#96d700]/50'
                    }`}
                  >
                    Apply
                  </button>
                </div>
                {referralApplied && (
                  <p className="text-[13px] font-medium text-[#1b7a10]">
                    ✓ Referral “{referralApplied}” applied
                  </p>
                )}
              </div>

              {/* 5. Redeem Points (Figma node 955:2567) */}
              <div className="bg-white border border-[#f3f4f6] rounded-[16px] p-[22px] flex flex-col gap-[16px]">
                <h3 className="font-semibold text-[13px] tracking-[0.325px] uppercase text-[#8a8a8a]">
                  Redeem Points
                </h3>
                <div className="flex flex-col gap-[10px] pb-[16px] border-b border-[#f3f4f6] text-[14px]">
                  <div className="flex justify-between">
                    <span className="text-[#8a8a8a]">Regular points</span>
                    <span className="font-bold text-[#1a1a1a]">0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8a8a8a]">Premium points</span>
                    <span className="font-bold text-[#1a1a1a]">0</span>
                  </div>
                  <div className="flex justify-between pt-[10px] border-t border-dashed border-[#f3f4f6] text-[15px]">
                    <span className="font-bold text-[#1a1a1a]">Total available points</span>
                    <span className="font-bold text-[#1b7a10]">0 pts = ₦0.00</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[15px] text-[#1a1a1a]">Use points</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={usePoints}
                    onClick={() => setUsePoints((v) => !v)}
                    className={`w-[48px] h-[24px] rounded-full border border-[#d3d2d3] p-[2px] flex items-center transition-colors cursor-pointer ${
                      usePoints ? 'bg-[#1b7a10] justify-end' : 'bg-[#f4f4f4] justify-start'
                    }`}
                  >
                    <span className="size-[18px] rounded-full bg-white shadow" />
                  </button>
                </div>
              </div>

              {/* 6. Payment Summary (Figma node 955:2593) */}
              <div className="bg-white border border-[#f3f4f6] rounded-[16px] p-[22px] flex flex-col gap-[12px]">
                <h3 className="font-semibold text-[13px] tracking-[0.325px] uppercase text-[#8a8a8a]">
                  Payment Summary
                </h3>
                <div className="flex justify-between text-[14px]">
                  <span className="text-[#6b6b6b]">Subtotal</span>
                  <span className="font-bold text-[#1a1a1a]">{formatNairaDec(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[14px]">
                    <span className="text-[#6b6b6b]">Discount</span>
                    <span className="font-bold text-[#1b7a10]">
                      −{formatNairaDec(discountAmount)}
                    </span>
                  </div>
                )}
                {giftDeduction > 0 && appliedCard && (
                  <div className="flex justify-between text-[14px]">
                    <span className="text-[#6b6b6b]">Gift card ({appliedCard.code})</span>
                    <span className="font-bold text-[#1b7a10]">
                      −{formatNairaDec(giftDeduction)}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between pt-[14px] border-t border-[#f3f4f6]">
                  <span className="font-bold text-[16px] text-[#1a1a1a]">Total payable</span>
                  <span className="font-bold text-[24px] text-[#1a1a1a]">
                    {formatNairaDec(totalPayable)}
                  </span>
                </div>
              </div>
            </div>

            {/* Footer (Figma node 954:2452) */}
            <div className="bg-white border-t border-[#f3f4f6] px-[24px] sm:px-[40px] py-[20px] shrink-0 flex flex-col items-center gap-[10px]">
              <button
                type="button"
                onClick={handleCompletePayment}
                className="w-full h-[54px] rounded-[14px] bg-[#1b7a10] hover:bg-[#166b0d] text-white font-bold text-[16px] shadow-xs transition-colors cursor-pointer"
              >
                {totalPayable === 0 && giftDeduction > 0
                  ? 'Confirm payment with Gift Card'
                  : giftDeduction > 0
                  ? `Pay ${formatNairaDec(totalPayable)} remaining via Paystack`
                  : `Pay ${formatNairaDec(totalPayable)} via Paystack`}
              </button>
              <div className="inline-flex items-center gap-[6px] text-[12px] text-[#8a8a8a]">
                <img src={dialogInfo} alt="" width={12} height={12} />
                <span>Secured by Paystack</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
