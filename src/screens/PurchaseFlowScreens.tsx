import { useState } from 'react';
import { COLOR_VARIANTS, DENOMINATIONS, formatNaira } from '../data/giftCards';
import type {
  Denomination,
  GiftCardItem,
  PurchaseRecipientType,
  ScreenId,
} from '../types/giftCard';
import { ActionButton } from '../components/Buttons';
import { ConnectNigeriaGiftCardsLanding } from '../components/ConnectNigeriaGiftCardsLanding';
import { GiftCardHeroBanner } from '../components/GiftCardHeroBanner';
import { GiftCardTabs } from '../components/GiftCardTabs';
import { GiftCardVisual } from '../components/GiftCardVisual';
import successCheck from '../assets/success-check.svg';

interface PurchaseFlowProps {
  screen:
    | '01-available'
    | '32-gift-card-dashboard'
    | '02-buy'
    | '04-purchase-success'
    | '05-payment-failed';
  selectedDenom: Denomination;
  onSelectDenom: (denom: Denomination) => void;
  onNavigate: (screen: ScreenId) => void;
  activeCount: number;
  usedCount: number;
  sharedCount?: number;
  lastPurchasedCard: GiftCardItem;
  onCompletePurchase: (cardDetails: {
    name: string;
    last4: string;
    email: string;
    purchasedFor: PurchaseRecipientType;
    recipientName?: string;
    recipientEmail?: string;
    giftNote?: string;
  }) => void;
  onShareCard: (card: GiftCardItem) => void;
  onCopyCode: (code: string) => void;
  copiedCode: string | null;
}

export function PurchaseFlowScreens({
  screen,
  selectedDenom,
  onSelectDenom,
  onNavigate,
  activeCount,
  usedCount,
  sharedCount = 0,
  lastPurchasedCard,
  onCompletePurchase,
  onShareCard,
  onCopyCode,
  copiedCode,
}: PurchaseFlowProps) {
  const [receiptEmail, setReceiptEmail] = useState('nneka.okafor@example.com');
  const [purchasedFor, setPurchasedFor] = useState<PurchaseRecipientType>('other');
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [buyFormError, setBuyFormError] = useState<string | null>(null);

  if (screen === '01-available') {
    return (
      <ConnectNigeriaGiftCardsLanding
        onSelectCardDesign={(design) => {
          onSelectDenom({
            ...selectedDenom,
            occasion: design.title,
            imageUrl: design.image,
            lightText: design.logoTone === 'white',
            colorVariant: 'original',
          });
          onNavigate('02-buy');
        }}
      />
    );
  }

  if (screen === '32-gift-card-dashboard') {
    const row1 = DENOMINATIONS.slice(0, 3);
    const row2 = DENOMINATIONS.slice(3, 6);

    return (
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[24px] px-[24px] md:px-[128px] pt-[32px] pb-[48px]">
        <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f] whitespace-pre-wrap">
          {'Account  /  Gift cards'}
        </p>

        <div className="flex flex-col gap-[10px]">
          <h1 className="font-archivo font-semibold text-[29.03px] leading-normal text-[#010817]">
            Gift cards
          </h1>
          <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
            Thoughtful to give. Flexible to spend. All in one place.
          </p>
        </div>

        <GiftCardHeroBanner />

        <GiftCardTabs
          activeTab="available"
          availableCount={DENOMINATIONS.length}
          activeCount={activeCount}
          usedCount={usedCount}
          sharedCount={sharedCount}
          onSelectTab={onNavigate}
        />

        {[row1, row2].map((row, rowIdx) => (
          <div key={rowIdx} className="grid grid-cols-1 md:grid-cols-3 gap-[24px] w-full">
            {row.map((denom) => (
              <div
                key={denom.amount}
                className="bg-white flex flex-col gap-[16px] items-start p-[16px] rounded-[12px]"
              >
                <GiftCardVisual
                  amount={denom.amount}
                  theme={denom.theme}
                  artStyle={denom.artStyle}
                  label={denom.occasion}
                />
                <ActionButton
                  variant="primary"
                  onClick={() => {
                    onSelectDenom(denom);
                    onNavigate('02-buy');
                  }}
                >
                  Buy gift card
                </ActionButton>
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (screen === '02-buy') {
    return (
      <div className="min-h-screen bg-[#F6F7F9]">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-[24px] px-[20px] md:px-[48px] pt-[32px] pb-[56px]">
          <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#4F5A52] whitespace-pre-wrap">
            <button
              type="button"
              onClick={() => onNavigate('01-available')}
              className="hover:text-[#2F7D1A] hover:underline cursor-pointer"
            >
              ← Gift cards
            </button>
            {'  /  Send a gift card'}
          </p>

          <div className="flex flex-col gap-[8px]">
            <h1 className="font-archivo font-bold text-[30px] sm:text-[34px] leading-tight text-[#0E1B12]">
              {selectedDenom.occasion} gift card
            </h1>
            <p className="font-archivo font-normal text-[15px] text-[#4F5A52]">
              Pick an amount, personalize the card, and send it in seconds.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-[28px] items-start w-full">
            <div className="bg-white border border-[#E4E7E2] flex flex-1 flex-col gap-[22px] items-start p-[28px] rounded-[18px] w-full">
              <GiftCardVisual
                amount={selectedDenom.amount}
                theme={selectedDenom.theme}
                artStyle={selectedDenom.artStyle}
                colorVariant={selectedDenom.colorVariant}
                imageUrl={selectedDenom.imageUrl}
                lightTextOverride={selectedDenom.lightText}
                label={selectedDenom.occasion}
              />

              {/* Amount selector pills */}
              <div className="flex flex-col gap-[10px] w-full">
                <p className="font-archivo font-medium text-[14px] text-[#0E1B12]">
                  Choose an amount
                </p>
                <div className="grid grid-cols-3 gap-[8px] w-full">
                  {DENOMINATIONS.map((d) => {
                    const isSelected = selectedDenom.amount === d.amount;
                    return (
                      <button
                        key={d.amount}
                        type="button"
                        onClick={() =>
                          onSelectDenom({
                            ...selectedDenom,
                            amount: d.amount,
                            label: d.label,
                          })
                        }
                        className={`h-[44px] rounded-full font-archivo text-[14.5px] transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#2F7D1A] text-white font-semibold'
                            : 'bg-[#F6F7F4] text-[#0E1B12] font-medium hover:bg-[#EAECE6]'
                        }`}
                      >
                        {d.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-[10px] w-full">
                <p className="font-archivo font-medium text-[14px] text-[#0E1B12]">
                  Card design
                </p>
                <div className="flex flex-wrap gap-[8px]">
                  {DENOMINATIONS.map((d) => {
                    const isChosen = selectedDenom.artStyle === d.artStyle;
                    return (
                      <button
                        key={d.artStyle}
                        type="button"
                        onClick={() =>
                          onSelectDenom({
                            ...selectedDenom,
                            artStyle: d.artStyle,
                            occasion: d.occasion,
                            theme: d.theme,
                            imageUrl: undefined,
                            lightText: undefined,
                          })
                        }
                        className={`px-[14px] py-[7px] rounded-full font-archivo text-[13px] transition-colors cursor-pointer ${
                          isChosen
                            ? 'bg-[#0E1B12] text-white font-semibold'
                            : 'bg-[#F6F7F4] text-[#4F5A52] hover:bg-[#EAECE6]'
                        }`}
                      >
                        {d.occasion}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-[10px] w-full">
                <p className="font-archivo font-medium text-[14px] text-[#0E1B12]">
                  Color theme
                </p>
                <div className="flex flex-wrap gap-[8px]">
                  {COLOR_VARIANTS.map((v) => {
                    const activeVariant = (selectedDenom.colorVariant || 'original') === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() =>
                          onSelectDenom({
                            ...selectedDenom,
                            colorVariant: v.id,
                          })
                        }
                        className={`inline-flex items-center gap-[6px] px-[14px] py-[7px] rounded-full font-archivo text-[13px] transition-colors cursor-pointer ${
                          activeVariant
                            ? 'bg-[#0E1B12] text-white font-semibold'
                            : 'bg-[#F6F7F4] text-[#4F5A52] hover:bg-[#EAECE6]'
                        }`}
                      >
                        <span
                          className="inline-block size-[10px] rounded-full ring-1 ring-black/15"
                          style={{ backgroundColor: v.swatch }}
                        />
                        <span>{v.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E4E7E2] flex flex-1 flex-col gap-[22px] items-start p-[28px] sm:p-[32px] rounded-[18px] w-full">
            {/* Who is it for? Segmented Pill */}
            <div className="flex flex-col gap-[12px] w-full">
              <p className="font-archivo font-medium text-[15px] text-[#010817]">
                Who is it for?
              </p>
              <div
                role="tablist"
                aria-label="Gift card delivery method"
                className="grid grid-cols-2 rounded-full bg-[#f4f5f2] p-[4px] w-full"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={purchasedFor === 'other'}
                  onClick={() => {
                    setPurchasedFor('other');
                    setBuyFormError(null);
                  }}
                  className={`min-h-[44px] rounded-full px-[16px] py-[10px] font-archivo text-[15px] transition-all cursor-pointer ${
                    purchasedFor === 'other'
                      ? 'bg-white text-[#010817] font-semibold shadow-[0px_1px_4px_rgba(16,24,40,0.08)]'
                      : 'text-[#5c645a] font-medium hover:text-[#010817]'
                  }`}
                >
                  Email it to them
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={purchasedFor === 'self'}
                  onClick={() => {
                    setPurchasedFor('self');
                    setBuyFormError(null);
                  }}
                  className={`min-h-[44px] rounded-full px-[16px] py-[10px] font-archivo text-[15px] transition-all cursor-pointer ${
                    purchasedFor === 'self'
                      ? 'bg-white text-[#010817] font-semibold shadow-[0px_1px_4px_rgba(16,24,40,0.08)]'
                      : 'text-[#5c645a] font-medium hover:text-[#010817]'
                  }`}
                >
                  I’ll give it myself
                </button>
              </div>
            </div>

            {purchasedFor === 'other' ? (
              <div className="flex flex-col gap-[18px] w-full">
                <label className="flex flex-col gap-[8px] w-full">
                  <span className="font-archivo font-medium text-[14.5px] text-[#010817]">
                    Their name
                  </span>
                  <input
                    type="text"
                    value={recipientName}
                    onChange={(e) => {
                      setRecipientName(e.target.value);
                      if (buyFormError) setBuyFormError(null);
                    }}
                    placeholder="Ejike"
                    className="w-full rounded-[16px] bg-[#f1f2ee] px-[18px] py-[14px] font-archivo text-[16px] text-[#010817] placeholder:text-[#868e83] outline-none focus:ring-2 focus:ring-[#4a7c2c]/40 transition-shadow"
                  />
                </label>

                <label className="flex flex-col gap-[8px] w-full">
                  <span className="font-archivo font-medium text-[14.5px] text-[#010817]">
                    Their email
                  </span>
                  <input
                    type="email"
                    value={recipientEmail}
                    onChange={(e) => {
                      setRecipientEmail(e.target.value);
                      if (buyFormError) setBuyFormError(null);
                    }}
                    placeholder="name@example.com"
                    className="w-full rounded-[16px] bg-[#f1f2ee] px-[18px] py-[14px] font-archivo text-[16px] text-[#010817] placeholder:text-[#868e83] outline-none focus:ring-2 focus:ring-[#4a7c2c]/40 transition-shadow"
                  />
                </label>

                <label className="flex flex-col gap-[8px] w-full">
                  <span className="font-archivo font-medium text-[14.5px] text-[#010817]">
                    Personal note{' '}
                    <span className="font-normal text-[#6c727f]">(optional)</span>
                  </span>
                  <input
                    type="text"
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Enjoy on Connect Nigeria!"
                    className="w-full rounded-[16px] bg-[#f1f2ee] px-[18px] py-[14px] font-archivo text-[15px] text-[#010817] placeholder:text-[#868e83] outline-none focus:ring-2 focus:ring-[#4a7c2c]/40 transition-shadow"
                  />
                </label>

                <p className="font-archivo text-[13.5px] text-[#5c645a] -mt-[6px]">
                  We email them the gift card and its code, with your name on it.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-[18px] w-full">
                <label className="flex flex-col gap-[8px] w-full">
                  <span className="font-archivo font-medium text-[14.5px] text-[#010817]">
                    Your email
                  </span>
                  <input
                    type="email"
                    value={receiptEmail}
                    onChange={(e) => {
                      setReceiptEmail(e.target.value);
                      if (buyFormError) setBuyFormError(null);
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-[16px] bg-[#f1f2ee] px-[18px] py-[14px] font-archivo text-[16px] text-[#010817] placeholder:text-[#868e83] outline-none focus:ring-2 focus:ring-[#4a7c2c]/40 transition-shadow"
                  />
                </label>

                <p className="font-archivo text-[13.5px] text-[#5c645a] -mt-[6px]">
                  The gift card appears in your dashboard right after payment with its code and a
                  shareable link so you can use it or give it yourself.
                </p>
              </div>
            )}

            <div className="bg-[#e6e8e3] h-px w-full" />

            {/* Order Total Summary */}
            <div className="flex flex-col gap-[10px] w-full">
              <div className="flex items-center justify-between text-[15px] text-[#5c645a]">
                <span className="font-archivo">{selectedDenom.occasion} gift card</span>
                <span className="font-archivo font-medium">{selectedDenom.label}</span>
              </div>
              <div className="flex items-baseline justify-between w-full">
                <span className="font-archivo font-semibold text-[18px] text-[#010817]">
                  Total
                </span>
                <span className="font-archivo font-bold text-[26px] leading-none text-[#010817]">
                  {selectedDenom.label}
                </span>
              </div>
            </div>

            {buyFormError && (
              <p
                role="alert"
                className="font-archivo text-[14px] font-medium text-[#b43c2f] -my-[6px]"
              >
                {buyFormError}
              </p>
            )}

            {/* Paystack Pill CTA */}
            <div className="flex flex-col items-center gap-[12px] w-full">
              <button
                type="button"
                onClick={() => {
                  if (purchasedFor === 'other') {
                    const email = recipientEmail.trim();
                    if (!email) {
                      setBuyFormError('Please enter their email, or switch to “I’ll give it myself”.');
                      return;
                    }
                    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                      setBuyFormError('Please enter a valid recipient email address.');
                      return;
                    }
                  } else {
                    const email = receiptEmail.trim();
                    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                      setBuyFormError('The customer email field is required.');
                      return;
                    }
                  }
                  setBuyFormError(null);
                  onCompletePurchase({
                    name: 'Nneka Okafor',
                    last4: '4242',
                    email: receiptEmail.trim() || 'nneka.okafor@example.com',
                    purchasedFor,
                    recipientName:
                      purchasedFor === 'other' && recipientName.trim()
                        ? recipientName.trim()
                        : undefined,
                    recipientEmail:
                      purchasedFor === 'other' && recipientEmail.trim()
                        ? recipientEmail.trim()
                        : undefined,
                    giftNote:
                      purchasedFor === 'other' && giftNote.trim()
                        ? giftNote.trim()
                        : undefined,
                  });
                  onNavigate('04-purchase-success');
                }}
                className="w-full h-[54px] rounded-full bg-[#2F7D1A] hover:bg-[#256514] text-white font-archivo font-semibold text-[17px] transition-colors cursor-pointer"
              >
                Pay {selectedDenom.label}
              </button>

              <p className="inline-flex items-center gap-[6px] font-archivo text-[13px] text-[#6c727f]">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span>Secured by Paystack. We never see your card.</span>
              </p>

              <button
                type="button"
                onClick={() => onNavigate('01-available')}
                className="font-archivo text-[13.5px] font-medium text-[#5c645a] hover:text-[#010817] hover:underline cursor-pointer mt-[2px]"
              >
                Choose another value
              </button>
            </div>
          </div>
        </div>

        <div className="bg-[#FFF4E0] border border-[#F5E0B8] flex flex-col gap-[6px] items-start p-[20px] rounded-[18px] text-[#0E1B12] w-full">
          <p className="font-archivo font-semibold text-[15px] leading-normal">How it works</p>
          <p className="font-archivo font-normal text-[14px] text-[#4F5A52]">
            Choose a card &amp; amount → Complete payment via Paystack → Share the code or find it under Active.
          </p>
        </div>
        </div>
      </div>
    );
  }

  if (screen === '04-purchase-success') {
    const isForOther = lastPurchasedCard.purchasedFor === 'other';
    const shareLink =
      lastPurchasedCard.shareableLink ||
      `https://giftcard-three-ivory.vercel.app/gift-cards/share?code=${lastPurchasedCard.code}`;
    const isCodeCopied = copiedCode === lastPurchasedCard.code;
    const isLinkCopied = copiedCode === shareLink;

    return (
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[24px] px-[24px] md:px-[128px] pt-[32px] pb-[48px]">
        <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f] whitespace-pre-wrap">
          <button
            type="button"
            onClick={() => onNavigate('01-available')}
            className="hover:underline cursor-pointer"
          >
            Gift cards
          </button>
          {'  /  Purchase successful'}
        </p>

        <div className="flex flex-col gap-[10px]">
          <h1 className="font-archivo font-semibold text-[29.03px] leading-normal text-[#010817]">
            Your gift card is ready
          </h1>
          <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
            {isForOther
              ? lastPurchasedCard.recipientEmail
                ? `Payment successful. We sent the gift card to ${lastPurchasedCard.recipientEmail}, and you can also share the link or code below.`
                : 'Payment successful. Share the link or gift card code below with your recipient.'
              : 'Payment successful. Your gift card is now in your dashboard and Active gift cards.'}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-[32px] items-start w-full">
          <div className="bg-white flex flex-1 flex-col gap-[24px] items-start p-[32px] rounded-[12px] w-full">
            <img src={successCheck} alt="Purchase successful" className="size-[48px]" />
            <h2 className="font-archivo font-semibold text-[24.19px] leading-normal text-[#010817]">
              {isForOther
                ? 'Ready to share with your recipient'
                : 'Added to your dashboard'}
            </h2>

            <div className="bg-[#d7f1d3] flex flex-col gap-[10px] items-start p-[20px] rounded-[12px] text-[#010817] w-full">
              <p className="font-archivo font-semibold text-[16.8px] leading-normal">
                {formatNaira(lastPurchasedCard.initialValue)}
              </p>
              <p className="font-archivo font-normal text-[14px] leading-[115.625%]">
                {isForOther
                  ? lastPurchasedCard.recipientEmail
                    ? `Emailed to ${lastPurchasedCard.recipientEmail} · Not yet redeemed`
                    : 'Purchased for another user · Share link or code below'
                  : 'Saved to your Active gift cards · Ready to spend'}
              </p>
            </div>

            <div className="flex flex-col gap-[6px] w-full">
              <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
                Gift card code
              </p>
              <p className="font-archivo font-semibold text-[24.19px] leading-normal text-[#010817]">
                {lastPurchasedCard.code}
              </p>
            </div>

            {isForOther && (
              <div className="flex flex-col gap-[8px] w-full">
                <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
                  Shareable gift link
                </p>
                <div className="bg-[#f4f4f4] border border-[#d0d5dd] rounded-[8px] px-[14px] py-[10px] font-archivo text-[13.5px] text-[#010817] break-all w-full">
                  {shareLink}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-[12px] w-full">
              <ActionButton
                variant="secondary"
                onClick={() => onCopyCode(lastPurchasedCard.code)}
              >
                {isCodeCopied ? 'Code copied' : 'Copy code'}
              </ActionButton>
              {isForOther && (
                <ActionButton
                  variant="secondary"
                  onClick={() => onCopyCode(shareLink)}
                >
                  {isLinkCopied ? 'Link copied' : 'Copy shareable link'}
                </ActionButton>
              )}
              <ActionButton
                variant="primary"
                onClick={() =>
                  isForOther
                    ? onShareCard(lastPurchasedCard)
                    : onNavigate('00-dashboard')
                }
              >
                {isForOther ? 'Share gift card' : 'Go to Dashboard'}
              </ActionButton>
            </div>

            <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
              {isForOther
                ? 'Only share this code or link with your intended recipient.'
                : 'Your card is ready to use at checkout on Connect Nigeria and Quote Request.'}
            </p>
          </div>

          <div className="bg-white flex flex-col gap-[24px] items-start p-[32px] rounded-[12px] w-full lg:w-[432px] shrink-0">
            <h2 className="font-archivo font-semibold text-[24.19px] leading-normal text-[#010817]">
              Purchase details
            </h2>

            <div className="flex items-start justify-between text-[14px] w-full">
              <span className="font-archivo text-[#6c727f]">Amount paid</span>
              <span className="font-archivo font-medium text-[#010817]">
                {formatNaira(lastPurchasedCard.initialValue)}
              </span>
            </div>
            <div className="flex items-start justify-between text-[14px] w-full">
              <span className="font-archivo text-[#6c727f]">Purchase date</span>
              <span className="font-archivo font-medium text-[#010817]">
                {lastPurchasedCard.purchasedDate}
              </span>
            </div>
            <div className="flex items-start justify-between text-[14px] w-full">
              <span className="font-archivo text-[#6c727f]">Payment method</span>
              <span className="font-archivo font-medium text-[#010817]">
                Visa · 4242
              </span>
            </div>
            <div className="flex items-start justify-between text-[14px] w-full">
              <span className="font-archivo text-[#6c727f]">Reference</span>
              <span className="font-archivo font-medium text-[#010817]">GC-251126-0842</span>
            </div>

            <div className="bg-[#ebebeb] h-px w-full" />

            <ActionButton variant="primary" onClick={() => onNavigate('06-active')}>
              View active gift cards
            </ActionButton>
            <ActionButton variant="secondary" onClick={() => onNavigate('01-available')}>
              Buy another gift card
            </ActionButton>
          </div>
        </div>

        <div className="bg-[#d7f1d3] flex flex-col gap-[10px] items-start p-[20px] rounded-[12px] text-[#010817] w-full">
          <p className="font-archivo font-semibold text-[16.8px] leading-normal">
            One gift card. One recipient.
          </p>
          <p className="font-archivo font-normal text-[14px] leading-[115.625%]">
            The card locks to the first person who successfully redeems it. They can keep using the
            remaining balance on future payments.
          </p>
        </div>
      </div>
    );
  }

  // 05 · Payment unsuccessful
  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[24px] px-[24px] md:px-[128px] pt-[32px] pb-[48px]">
      <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f] whitespace-pre-wrap">
        <button
          type="button"
          onClick={() => onNavigate('01-available')}
          className="hover:underline cursor-pointer"
        >
          Gift cards
        </button>
        {'  /  Payment unsuccessful'}
      </p>

      <div className="flex flex-col gap-[10px]">
        <h1 className="font-archivo font-semibold text-[29.03px] leading-normal text-[#010817]">
          Payment unsuccessful
        </h1>
        <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
          Your purchase was not completed.
        </p>
      </div>

      <div className="bg-white flex flex-col gap-[24px] items-start p-[32px] md:p-[48px] rounded-[12px] w-full">
        <h2 className="font-archivo font-semibold text-[24.19px] leading-normal text-[#010817]">
          Let’s try that again
        </h2>

        <div className="bg-[#fce8d7] flex flex-col gap-[10px] items-start p-[20px] rounded-[12px] text-[#010817] w-full">
          <p className="font-archivo font-semibold text-[16.8px] leading-normal">
            Your payment could not be completed
          </p>
          <p className="font-archivo font-normal text-[14px] leading-[115.625%]">
            No gift card was created. Check your card details or try another payment method.
          </p>
        </div>

        <div className="flex items-start justify-between text-[14px] w-full">
          <span className="font-archivo text-[#6c727f]">Gift card</span>
          <span className="font-archivo font-medium text-[#010817]">
            {selectedDenom.label} CN gift card
          </span>
        </div>
        <div className="flex items-start justify-between text-[14px] w-full">
          <span className="font-archivo text-[#6c727f]">Amount attempted</span>
          <span className="font-archivo font-medium text-[#010817]">{selectedDenom.label}</span>
        </div>
        <div className="flex items-start justify-between text-[14px] w-full">
          <span className="font-archivo text-[#6c727f]">Payment method</span>
          <span className="font-archivo font-medium text-[#010817]">Visa · 4242</span>
        </div>

        <div className="bg-[#ebebeb] h-px w-full" />

        <div className="flex flex-wrap gap-[16px] w-full">
          <ActionButton
            variant="primary"
            onClick={() => {
              onCompletePurchase({
                name: 'Nneka Okafor',
                last4: '4242',
                email: receiptEmail,
                purchasedFor,
                recipientName:
                  purchasedFor === 'other' && recipientName.trim()
                    ? recipientName.trim()
                    : undefined,
                recipientEmail:
                  purchasedFor === 'other' && recipientEmail.trim()
                    ? recipientEmail.trim()
                    : undefined,
                giftNote:
                  purchasedFor === 'other' && giftNote.trim()
                    ? giftNote.trim()
                    : undefined,
              });
              onNavigate('04-purchase-success');
            }}
          >
            Try payment again
          </ActionButton>
          <ActionButton
            variant="secondary"
            onClick={() => onNavigate('02-buy')}
          >
            Change payment method
          </ActionButton>
        </div>

        <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
          If a debit appears on your bank account, keep your payment reference and contact support.
        </p>

        <ActionButton variant="secondary" onClick={() => onNavigate('01-available')}>
          Back to gift cards
        </ActionButton>
      </div>
    </div>
  );
}
