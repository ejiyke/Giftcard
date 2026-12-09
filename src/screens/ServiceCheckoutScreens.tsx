import { useState, useEffect, useRef } from 'react';
import { formatNaira } from '../data/giftCards';
import { LOCKED_OTHER_USER_CODES } from '../data/metrics';
import type { CheckoutOrder, GiftCardItem, ScreenId } from '../types/giftCard';
import { ActionButton } from '../components/Buttons';
import alertCircle from '../assets/alert-circle.svg';
import successCheck from '../assets/success-check.svg';

interface ServiceCheckoutProps {
  screen:
    | '12-checkout-enter'
    | '13-checkout-partial'
    | '14-checkout-full'
    | '15-service-payment-success'
    | '16-checkout-eligibility-error'
    | '17-checkout-insufficient-balance';
  activeCards: GiftCardItem[];
  usedCards: GiftCardItem[];
  onNavigate: (screen: ScreenId) => void;
  onConfirmServicePayment: (code: string, deductionAmount: number) => void;
  onRecordFailedRedemption: () => void;
  onViewHistoryForCard: (code: string) => void;
  checkoutOrder?: CheckoutOrder;
  onCopyCode?: (text: string) => void;
  copiedCode?: string | null;
}

const DEFAULT_ORDER: CheckoutOrder = {
  title: 'Quote Request service',
  category: 'Quote Request',
  orderId: 'QR-251126-019',
  vendor: 'Connect Nigeria',
  total: 25000,
  purchasedFor: 'self',
};

export function ServiceCheckoutScreens({
  screen,
  activeCards,
  usedCards,
  onNavigate,
  onConfirmServicePayment,
  onRecordFailedRedemption,
  onViewHistoryForCard,
  checkoutOrder,
  onCopyCode,
  copiedCode,
}: ServiceCheckoutProps) {
  const activeOrder = checkoutOrder || DEFAULT_ORDER;
  const SERVICE_TOTAL = activeOrder.total;
  const [generatedGiftCode, setGeneratedGiftCode] = useState('CN-GIFT-7A4K');
  const [paymentMode, setPaymentMode] = useState<'giftcard' | 'card'>('giftcard');
  const [codeInput, setCodeInput] = useState(
    screen === '12-checkout-enter'
      ? ''
      : screen === '14-checkout-full'
      ? 'CN-8R3D-6T5W'
      : 'CN-7K9M-4P2X'
  );
  const [amountInput, setAmountInput] = useState(
    screen === '14-checkout-full'
      ? '25,000'
      : screen === '17-checkout-insufficient-balance'
      ? '20,000'
      : '10,000'
  );
  const [eligibilityReason, setEligibilityReason] = useState<string>(
    'Check the code and try again. It may be invalid or already linked to another user.'
  );
  const [lastPaidGiftCard, setLastPaidGiftCard] = useState(10000);
  const [lastPaidCode, setLastPaidCode] = useState('CN-7K9M-4P2X');

  // Track whether navigation came from internal checkout action so we don't overwrite user-entered code
  const internalNavRef = useRef(false);

  useEffect(() => {
    if (internalNavRef.current) {
      internalNavRef.current = false;
      return;
    }
    if (screen === '12-checkout-enter') {
      setCodeInput('');
      setPaymentMode('giftcard');
    } else if (screen === '13-checkout-partial') {
      setCodeInput('CN-7K9M-4P2X');
      setAmountInput('10,000');
      setPaymentMode('giftcard');
    } else if (screen === '14-checkout-full') {
      setCodeInput('CN-8R3D-6T5W');
      setAmountInput('25,000');
      setPaymentMode('giftcard');
    } else if (screen === '16-checkout-eligibility-error') {
      setCodeInput('CN-LOCK-9999');
      setEligibilityReason(
        'This gift card is already linked to another user and cannot be redeemed on your account.'
      );
      setPaymentMode('giftcard');
    } else if (screen === '17-checkout-insufficient-balance') {
      setCodeInput('CN-7K9M-4P2X');
      setAmountInput('20,000');
      setPaymentMode('giftcard');
    }
  }, [screen]);

  const parseAmount = (val: string) => {
    const n = Number(val.replace(/[^\d]/g, ''));
    return Number.isNaN(n) ? 0 : n;
  };

  const navigateInternal = (next: ScreenId) => {
    internalNavRef.current = true;
    onNavigate(next);
  };

  const matchedActiveCard = activeCards.find(
    (c) => c.code.toUpperCase() === codeInput.trim().toUpperCase()
  );

  const handleCheckGiftCard = () => {
    const trimmed = codeInput.trim().toUpperCase();
    if (!trimmed) {
      setEligibilityReason('Enter a gift card code to check validity and balance.');
      onRecordFailedRedemption();
      navigateInternal('16-checkout-eligibility-error');
      return;
    }

    if ((LOCKED_OTHER_USER_CODES as readonly string[]).includes(trimmed)) {
      setEligibilityReason(
        'This gift card is already linked to another user and cannot be redeemed on your account.'
      );
      onRecordFailedRedemption();
      navigateInternal('16-checkout-eligibility-error');
      return;
    }

    const matched = activeCards.find((c) => c.code.toUpperCase() === trimmed);
    if (!matched || matched.currentBalance <= 0) {
      const usedMatch = usedCards.find((c) => c.code.toUpperCase() === trimmed);
      setEligibilityReason(
        usedMatch
          ? 'This gift card has a ₦0 balance and has moved to Inactive/Used.'
          : 'Check the code and try again. It may be invalid or already linked to another user.'
      );
      onRecordFailedRedemption();
      navigateInternal('16-checkout-eligibility-error');
      return;
    }

    if (matched.currentBalance >= SERVICE_TOTAL) {
      setAmountInput(SERVICE_TOTAL.toLocaleString('en-NG'));
      navigateInternal('14-checkout-full');
    } else {
      const suggested = Math.min(10000, matched.currentBalance);
      setAmountInput(suggested.toLocaleString('en-NG'));
      navigateInternal('13-checkout-partial');
    }
  };

  const handleAmountApply = () => {
    const avail = matchedActiveCard ? matchedActiveCard.currentBalance : 15000;
    const requested = parseAmount(amountInput);

    if (requested <= 0) {
      setAmountInput('1,000');
      navigateInternal('13-checkout-partial');
      return;
    }
    if (requested > avail) {
      onRecordFailedRedemption();
      navigateInternal('17-checkout-insufficient-balance');
      return;
    }
    if (requested >= SERVICE_TOTAL) {
      setAmountInput(SERVICE_TOTAL.toLocaleString('en-NG'));
      navigateInternal('14-checkout-full');
    } else {
      setAmountInput(requested.toLocaleString('en-NG'));
      navigateInternal('13-checkout-partial');
    }
  };

  if (screen === '15-service-payment-success') {
    const remainingCardPaid = Math.max(0, SERVICE_TOTAL - lastPaidGiftCard);
    const updatedActive = activeCards.find(
      (c) => c.code.toUpperCase() === lastPaidCode.toUpperCase()
    );
    const updatedUsed = usedCards.find(
      (c) => c.code.toUpperCase() === lastPaidCode.toUpperCase()
    );
    const newBalance = updatedActive
      ? updatedActive.currentBalance
      : updatedUsed
      ? 0
      : 5000;

    return (
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[24px] px-[24px] md:px-[128px] pt-[32px] pb-[48px]">
        <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f] whitespace-pre-wrap">
          <button
            type="button"
            onClick={() =>
              onNavigate(activeOrder.productSlug ? '24-product-detail' : '12-checkout-enter')
            }
            className="hover:underline cursor-pointer"
          >
            {activeOrder.category}
          </button>
          {'  /  Payment successful'}
        </p>

        <div className="flex flex-col gap-[10px]">
          <h1 className="font-archivo font-semibold text-[29.03px] leading-normal text-[#010817]">
            {activeOrder.purchasedFor === 'other'
              ? 'All paid. Your gift is ready to share.'
              : 'All paid. You’re good to go.'}
          </h1>
          <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
            {activeOrder.purchasedFor === 'other'
              ? activeOrder.recipientEmail
                ? `We emailed the gift voucher to ${activeOrder.recipientEmail}. You can also share the link or code below.`
                : 'Share the generated link or redemption code below with your recipient.'
              : lastPaidGiftCard > 0
              ? 'Your order is now in your dashboard and your gift card balance has been updated.'
              : 'Your card payment is complete and your order now appears in your dashboard.'}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-[32px] items-start w-full">
          <div className="bg-white flex flex-1 flex-col gap-[24px] items-start p-[32px] rounded-[12px] w-full">
            <img src={successCheck} alt="Payment successful" className="size-[48px]" />
            <h2 className="font-archivo font-semibold text-[24.19px] leading-normal text-[#010817]">
              {formatNaira(SERVICE_TOTAL)} paid successfully
            </h2>
            <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
              {activeOrder.title} · Order {activeOrder.orderId}
            </p>

            {activeOrder.purchasedFor === 'other' && (
              <div className="bg-[#f0faf0] border border-[#cde8c8] rounded-[12px] p-[20px] flex flex-col gap-[12px] w-full">
                <p className="font-archivo font-semibold text-[16px] text-[#010817]">
                  Gift delivery details
                </p>
                {activeOrder.recipientEmail && (
                  <p className="font-archivo text-[13px] text-[#1b7a10] font-medium">
                    ✓ Sent to {activeOrder.recipientEmail}
                  </p>
                )}
                {activeOrder.giftNote && (
                  <p className="font-archivo text-[13px] text-[#475467] italic">
                    “{activeOrder.giftNote}”
                  </p>
                )}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[10px] bg-white border border-[#d0d5dd] rounded-[10px] px-[14px] py-[10px]">
                  <div>
                    <p className="font-archivo text-[12px] text-[#6c727f]">Redemption code</p>
                    <p className="font-archivo font-bold text-[16px] text-[#010817]">
                      {generatedGiftCode}
                    </p>
                  </div>
                  <ActionButton
                    variant="secondary"
                    onClick={() => onCopyCode?.(generatedGiftCode)}
                    className="!px-[12px] !py-[6px] !text-[13px]"
                  >
                    {copiedCode === generatedGiftCode ? '✓ Copied code' : 'Copy code'}
                  </ActionButton>
                </div>
                {(() => {
                  const origin =
                    typeof window !== 'undefined'
                      ? window.location.origin
                      : 'https://giftcard-three-ivory.vercel.app';
                  const shareLink = `${origin}/product?slug=${
                    activeOrder.productSlug || 'quote-request-service'
                  }&gift=${generatedGiftCode}`;
                  return (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[10px] bg-white border border-[#d0d5dd] rounded-[10px] px-[14px] py-[10px]">
                      <div className="min-w-0 flex-1">
                        <p className="font-archivo text-[12px] text-[#6c727f]">Shareable link</p>
                        <p className="font-archivo text-[13px] font-medium text-[#010817] truncate">
                          {shareLink}
                        </p>
                      </div>
                      <ActionButton
                        variant="secondary"
                        onClick={() => onCopyCode?.(shareLink)}
                        className="!px-[12px] !py-[6px] !text-[13px] shrink-0"
                      >
                        {copiedCode === shareLink ? '✓ Copied link' : 'Copy link'}
                      </ActionButton>
                    </div>
                  );
                })()}
              </div>
            )}

            <div className="bg-[#ebebeb] h-px w-full" />

            <div className="flex items-start justify-between text-[14px] w-full">
              <span className="font-archivo text-[#6c727f]">Gift card payment</span>
              <span className="font-archivo font-medium text-[#010817]">
                {formatNaira(lastPaidGiftCard)}
              </span>
            </div>
            <div className="flex items-start justify-between text-[14px] w-full">
              <span className="font-archivo text-[#6c727f]">Visa ending 4242</span>
              <span className="font-archivo font-medium text-[#010817]">
                {formatNaira(remainingCardPaid)}
              </span>
            </div>
            <div className="flex items-start justify-between font-archivo font-semibold text-[16.8px] text-[#010817] w-full">
              <span>Total paid</span>
              <span>{formatNaira(SERVICE_TOTAL)}</span>
            </div>

            <div className="bg-[#ebebeb] h-px w-full" />

            <div className="flex items-start justify-between text-[14px] w-full">
              <span className="font-archivo text-[#6c727f]">Recipient</span>
              <span className="font-archivo font-medium text-[#010817]">
                {activeOrder.purchasedFor === 'other'
                  ? activeOrder.recipientEmail || 'Another user (link / code)'
                  : 'For myself (Dashboard)'}
              </span>
            </div>
            <div className="flex items-start justify-between text-[14px] w-full">
              <span className="font-archivo text-[#6c727f]">Payment date</span>
              <span className="font-archivo font-medium text-[#010817]">08 Dec 2026</span>
            </div>
            <div className="flex items-start justify-between text-[14px] w-full">
              <span className="font-archivo text-[#6c727f]">Reference</span>
              <span className="font-archivo font-medium text-[#010817]">PAY-081226-019</span>
            </div>

            <div className="flex flex-wrap gap-[16px] w-full">
              <ActionButton variant="primary" onClick={() => onNavigate('00-dashboard')}>
                {activeOrder.purchasedFor === 'other' ? 'Go to dashboard' : 'View in dashboard'}
              </ActionButton>
              <ActionButton variant="secondary" onClick={() => onNavigate('23-cn-landing')}>
                Back to Connect Nigeria
              </ActionButton>
            </div>
          </div>

          {lastPaidGiftCard > 0 && (
            <div className="bg-white flex flex-col gap-[24px] items-start p-[32px] rounded-[12px] w-full lg:w-[432px] shrink-0">
              <h2 className="font-archivo font-semibold text-[20.16px] leading-normal text-[#010817]">
                Your gift card balance
              </h2>

              <div className="bg-[#d7f1d3] flex flex-col gap-[14px] items-start p-[24px] rounded-[12px] text-[#010817] w-full">
                <p className="font-archivo font-semibold text-[29.03px] leading-normal">
                  {formatNaira(newBalance)}
                </p>
                <p className="font-archivo font-normal text-[14px] leading-[115.625%]">
                  {newBalance > 0
                    ? 'Available for your next payment'
                    : 'Card fully redeemed · Balance ₦0'}
                </p>
              </div>

              <p className="font-archivo font-semibold text-[16.8px] leading-normal text-[#010817]">
                {lastPaidCode}
              </p>
              <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
                {newBalance > 0
                  ? 'Still active · Linked to you'
                  : 'Fully used · Moved to Inactive/Used'}
              </p>

              <div className="bg-[#ebebeb] h-px w-full" />

              <h3 className="font-archivo font-semibold text-[16.8px] leading-normal text-[#010817]">
                Payment history updated
              </h3>
              <div className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#010817]">
                <p className="mb-0">08 Dec 2026 · {activeOrder.title}</p>
                <p>
                  −{formatNaira(lastPaidGiftCard)} · Balance after {formatNaira(newBalance)}
                </p>
              </div>

              <ActionButton
                variant="secondary"
                onClick={() => onViewHistoryForCard(lastPaidCode)}
              >
                View payment history
              </ActionButton>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Screens 12, 13, 14, 16, 17 share the Quote Request Checkout layout
  const isPartial = screen === '13-checkout-partial' && paymentMode === 'giftcard';
  const isFull = screen === '14-checkout-full' && paymentMode === 'giftcard';
  const isEligibilityError = screen === '16-checkout-eligibility-error' && paymentMode === 'giftcard';
  const isInsufficient = screen === '17-checkout-insufficient-balance' && paymentMode === 'giftcard';

  const availableBalance = matchedActiveCard
    ? matchedActiveCard.currentBalance
    : isFull
    ? 25000
    : 15000;

  const rawRequested = parseAmount(amountInput);
  const deduction =
    paymentMode === 'card'
      ? 0
      : isFull
      ? Math.min(SERVICE_TOTAL, availableBalance)
      : isPartial
      ? Math.min(rawRequested || 10000, availableBalance, SERVICE_TOTAL)
      : 0;
  const remainingPayable = Math.max(0, SERVICE_TOTAL - deduction);
  const balanceAfter = Math.max(0, availableBalance - deduction);
  const maxUsable = Math.min(availableBalance, SERVICE_TOTAL);

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[24px] px-[24px] md:px-[128px] pt-[32px] pb-[48px]">
      <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f] whitespace-pre-wrap">
        <button
          type="button"
          onClick={() =>
            onNavigate(activeOrder.productSlug ? '24-product-detail' : '23-cn-landing')
          }
          className="hover:underline cursor-pointer"
        >
          {activeOrder.category}
        </button>
        {'  /  Checkout'}
      </p>

      <div className="flex flex-col gap-[10px]">
        <h1 className="font-archivo font-semibold text-[29.03px] leading-normal text-[#010817]">
          Complete your payment
        </h1>
        <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
          Choose how you would like to pay for your service.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-[32px] items-start w-full">
        {/* Left column */}
        <div className="bg-white flex flex-1 flex-col gap-[20px] items-start p-[32px] rounded-[12px] w-full">
          <h2 className="font-archivo font-semibold text-[24.19px] leading-normal text-[#010817]">
            Payment method
          </h2>

          <button
            type="button"
            onClick={() => setPaymentMode('giftcard')}
            className={`${
              paymentMode === 'giftcard' ? 'bg-[#d7f1d3]' : 'bg-[#f4f4f4] hover:bg-[#ebebeb]'
            } flex flex-col gap-[10px] items-start p-[20px] rounded-[12px] text-[#010817] w-full text-left cursor-pointer transition-colors`}
          >
            <p className="font-archivo font-semibold text-[16.8px] leading-normal whitespace-pre-wrap">
              {paymentMode === 'giftcard' ? '●  Pay with Gift Card' : '○  Pay with Gift Card'}
            </p>
            <p className="font-archivo font-normal text-[14px] leading-[115.625%]">
              Use all or part of your gift card balance.
            </p>
          </button>

          {paymentMode === 'giftcard' && (
            <>
              <label className="flex flex-col gap-[6px] w-full">
                <span className="font-archivo font-medium text-[14px] text-[#344054]">
                  Gift card code
                </span>
                <div
                  className={`bg-white border ${
                    isEligibilityError ? 'border-[#fda29b]' : 'border-[#d0d5dd]'
                  } flex items-center gap-[8px] px-[14px] py-[10px] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] w-full`}
                >
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="Enter your gift card code"
                    className="flex-1 bg-transparent font-archivo text-[16.8px] text-[#101828] placeholder:text-[#667085] outline-none"
                  />
                  {isEligibilityError && (
                    <img src={alertCircle} alt="Error" className="size-[16px] shrink-0" />
                  )}
                </div>
              </label>

              {screen === '12-checkout-enter' && (
                <>
                  <ActionButton variant="primary" onClick={handleCheckGiftCard}>
                    Check gift card
                  </ActionButton>
                  <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
                    The code will be checked for validity, eligibility and available balance. Test
                    codes: <span className="font-medium text-[#010817]">CN-8R3D-6T5W</span>{' '}
                    (₦25,000), <span className="font-medium text-[#010817]">CN-7K9M-4P2X</span>{' '}
                    (₦15,000), or <span className="font-medium text-[#010817]">CN-LOCK-9999</span>{' '}
                    (locked).
                  </p>
                  <div className="bg-[#ebebeb] h-px w-full" />
                  <h3 className="font-archivo font-semibold text-[16.8px] leading-normal text-[#010817]">
                    Sharing is for one recipient only
                  </h3>
                  <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
                    Your first successful payment links the gift card to you. Only you can use the
                    remaining balance.
                  </p>
                </>
              )}

              {isEligibilityError && (
                <>
                  <div className="bg-[#fce8d7] flex flex-col gap-[10px] items-start p-[20px] rounded-[12px] w-full">
                    <p className="font-archivo font-semibold text-[16.8px] leading-normal text-[#bf5933]">
                      You are not eligible for this gift card.
                    </p>
                    <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#010817]">
                      {eligibilityReason}
                    </p>
                  </div>
                  <ActionButton
                    variant="secondary"
                    onClick={() => onNavigate('12-checkout-enter')}
                  >
                    Check another code
                  </ActionButton>
                  <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
                    Your order is unchanged. No gift card balance has been deducted.
                  </p>
                </>
              )}

              {(isPartial || isFull || isInsufficient) && (
                <>
                  <div className="bg-[#d7f1d3] flex flex-col gap-[10px] items-start p-[20px] rounded-[12px] text-[#010817] w-full">
                    <p className="font-archivo font-semibold text-[16.8px] leading-normal whitespace-pre-wrap">
                      {`Available balance  ${formatNaira(availableBalance)}`}
                    </p>
                    <p className="font-archivo font-normal text-[14px] leading-[115.625%]">
                      {matchedActiveCard?.status === 'unredeemed' || isFull
                        ? 'Valid gift card · Not yet redeemed'
                        : 'Valid gift card · Linked to you'}
                    </p>
                  </div>

                  <label className="flex flex-col gap-[6px] w-full">
                    <span className="font-archivo font-medium text-[14px] text-[#344054]">
                      Amount to use (₦)
                    </span>
                    <div
                      className={`bg-white border ${
                        isInsufficient ? 'border-[#fda29b]' : 'border-[#d0d5dd]'
                      } flex items-center gap-[8px] px-[14px] py-[10px] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] w-full`}
                    >
                      <input
                        type="text"
                        value={amountInput}
                        onChange={(e) => setAmountInput(e.target.value)}
                        className="flex-1 bg-transparent font-archivo text-[16.8px] text-[#101828] outline-none"
                      />
                      {isInsufficient && (
                        <img src={alertCircle} alt="Error" className="size-[16px] shrink-0" />
                      )}
                    </div>
                  </label>

                  {isInsufficient ? (
                    <>
                      <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#bf5933]">
                        Insufficient balance. Enter {formatNaira(maxUsable)} or less.
                      </p>
                      <div className="flex flex-wrap gap-[16px] w-full">
                        <ActionButton variant="disabled">Apply gift card</ActionButton>
                        <ActionButton
                          variant="secondary"
                          onClick={() => {
                            setAmountInput(maxUsable.toLocaleString('en-NG'));
                            navigateInternal(
                              maxUsable >= SERVICE_TOTAL
                                ? '14-checkout-full'
                                : '13-checkout-partial'
                            );
                          }}
                        >
                          Use {formatNaira(maxUsable)} instead
                        </ActionButton>
                      </div>
                      <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
                        The gift card has not been applied to this order.
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="flex flex-wrap gap-[16px] w-full">
                        <ActionButton variant="secondary" onClick={handleAmountApply}>
                          Apply amount
                        </ActionButton>
                        <ActionButton
                          variant="secondary"
                          onClick={() => onNavigate('12-checkout-enter')}
                        >
                          Use another code
                        </ActionButton>
                      </div>
                      <p className="font-archivo font-medium text-[14px] leading-normal text-[#010817]">
                        Balance after successful payment: {formatNaira(balanceAfter)}
                      </p>
                      <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
                        {balanceAfter === 0
                          ? 'With no balance left, this card will move to Inactive/Used automatically after payment.'
                          : 'Your balance and payment history update only after the full payment succeeds.'}
                      </p>
                    </>
                  )}
                </>
              )}
            </>
          )}

          {!isFull && (
            <>
              <div className="bg-[#ebebeb] h-px w-full" />
              <h3 className="font-archivo font-semibold text-[16.8px] leading-normal text-[#010817]">
                {isPartial
                  ? `Pay the remaining ${formatNaira(remainingPayable)}`
                  : 'Or pay without a gift card'}
              </h3>
              <button
                type="button"
                onClick={() => setPaymentMode('card')}
                className={`${
                  paymentMode === 'card' || isPartial
                    ? 'bg-[#d7f1d3]'
                    : 'bg-[#f4f4f4] hover:bg-[#ebebeb]'
                } flex flex-col gap-[10px] items-start p-[20px] rounded-[12px] text-[#010817] w-full text-left cursor-pointer transition-colors`}
              >
                <p className="font-archivo font-semibold text-[16.8px] leading-normal whitespace-pre-wrap">
                  {paymentMode === 'card' || isPartial
                    ? '●  Debit or credit card'
                    : '○  Debit or credit card'}
                </p>
                <p className="font-archivo font-normal text-[14px] leading-[115.625%]">
                  Visa ending 4242 · Change card
                </p>
              </button>
            </>
          )}
        </div>

        {/* Right column: Order summary */}
        <div className="bg-white flex flex-col gap-[22px] items-start p-[28px] rounded-[12px] w-full lg:w-[432px] shrink-0">
          <h2 className="font-archivo font-semibold text-[24.19px] leading-normal text-[#010817]">
            Order summary
          </h2>
          <p className="font-archivo font-semibold text-[16.8px] leading-normal text-[#010817]">
            {activeOrder.title}
          </p>
          <div className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
            <p className="mb-0">Order {activeOrder.orderId}</p>
            <p className="mb-0">{activeOrder.vendor}</p>
            <p className="mt-[4px] font-medium text-[#010817]">
              {activeOrder.purchasedFor === 'other'
                ? `Gift for: ${activeOrder.recipientEmail || 'Another user (link & code)'}`
                : 'For myself (Appears in dashboard)'}
            </p>
          </div>

          <div className="bg-[#ebebeb] h-px w-full" />

          <div className="flex items-start justify-between text-[14px] w-full">
            <span className="font-archivo text-[#6c727f]">Service total</span>
            <span className="font-archivo font-medium text-[#010817]">
              {formatNaira(SERVICE_TOTAL)}
            </span>
          </div>
          <div className="flex items-start justify-between text-[14px] w-full">
            <span className="font-archivo text-[#6c727f]">Gift card deduction</span>
            <span className="font-archivo font-medium text-[#010817]">
              {deduction > 0 ? `−${formatNaira(deduction)}` : '₦0'}
            </span>
          </div>

          <div className="bg-[#ebebeb] h-px w-full" />

          <div className="flex items-start justify-between font-archivo font-semibold text-[16.8px] text-[#010817] w-full">
            <span>Remaining payable</span>
            <span>{formatNaira(remainingPayable)}</span>
          </div>

          {isPartial && (
            <div className="bg-[#d7f1d3] flex flex-col gap-[10px] items-start p-[20px] rounded-[12px] text-[#010817] w-full">
              <p className="font-archivo font-semibold text-[16.8px] leading-normal">
                Gift card applied
              </p>
              <p className="font-archivo font-normal text-[14px] leading-[115.625%]">
                {formatNaira(deduction)} from your gift card, and {formatNaira(remainingPayable)} by
                card.
              </p>
            </div>
          )}

          {isFull && (
            <div className="bg-[#d7f1d3] flex flex-col gap-[10px] items-start p-[20px] rounded-[12px] text-[#010817] w-full">
              <p className="font-archivo font-semibold text-[16.8px] leading-normal">
                Fully covered by your gift card
              </p>
              <p className="font-archivo font-normal text-[14px] leading-[115.625%]">
                No additional payment is required. Confirm below to complete your order.
              </p>
            </div>
          )}

          {!isPartial && !isFull && (
            <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
              {paymentMode === 'card'
                ? 'Paying full amount with Visa ending 4242.'
                : 'No gift card applied yet.'}
            </p>
          )}

          <ActionButton
            variant="primary"
            onClick={() => {
              const targetCode = codeInput.trim().toUpperCase() || 'CN-7K9M-4P2X';
              setLastPaidGiftCard(deduction);
              setLastPaidCode(targetCode);
              if (activeOrder.purchasedFor === 'other') {
                const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
                setGeneratedGiftCode(`CN-GIFT-${rand}`);
              }
              if (deduction > 0) {
                onConfirmServicePayment(targetCode, deduction);
              }
              navigateInternal('15-service-payment-success');
            }}
          >
            {isFull
              ? 'Confirm payment'
              : isPartial
              ? `Pay remaining ${formatNaira(remainingPayable)}`
              : `Pay ${formatNaira(SERVICE_TOTAL)} by card`}
          </ActionButton>

          <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
            Nothing is deducted until your payment succeeds.
          </p>

          <ActionButton
            variant="secondary"
            onClick={() =>
              onNavigate(activeOrder.productSlug ? '24-product-detail' : '01-available')
            }
          >
            {activeOrder.productSlug ? 'Back to product' : 'Back to order'}
          </ActionButton>
        </div>
      </div>
    </div>
  );
}
