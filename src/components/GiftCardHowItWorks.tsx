import type { ScreenId } from '../types/giftCard';
import christmasPresent from '../assets/gift-cards-gallery/christmas-present.jpg';
import newyearLagos from '../assets/gift-cards-gallery/newyear-lagos.jpg';
import glam from '../assets/gift-cards-gallery/glam.jpg';

interface GiftCardHowItWorksProps {
  onNavigate: (screen: ScreenId) => void;
}

const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    eyebrow: 'Step 01',
    title: 'Buy for yourself or someone else',
    description:
      'Pick any denomination from ₦1,000 to ₦100,000, choose a celebratory card design, and pay securely. Keep it in your dashboard or email it straight to a recipient—or generate a shareable code & claim link.',
    accentBg: 'bg-[#F3FAF1]',
    badgeBg: 'bg-[#DFF4DA] text-[#1B6B12]',
    cardImage: christmasPresent,
    cardAlt: 'Merry Christmas Connect Nigeria gift card',
    pillText: '₦25,000',
    pillDot: 'bg-[#1B7A10]',
  },
  {
    number: '02',
    eyebrow: 'Step 02',
    title: 'Share a link, code, or split value',
    description:
      'Send your unique gift code (CN-XXXX-XXXX) or claim link via WhatsApp, email, or text. Already own a card? Transfer full ownership or split part of your balance with someone else at ₦0 fee.',
    accentBg: 'bg-[#FDFBF5]',
    badgeBg: 'bg-[#FEF3C7] text-[#92400E]',
    cardImage: newyearLagos,
    cardAlt: 'New Year in Lagos Connect Nigeria gift card',
    pillText: 'CN-8R3D-6T5W',
    pillDot: 'bg-[#93C914]',
  },
  {
    number: '03',
    eyebrow: 'Step 03',
    title: 'Spend across Connect Nigeria',
    description:
      'Apply your gift card at checkout for Deals, Club Connect memberships, ConnectCRM plans, Advertisements, or Quote Request. Any leftover balance stays active on your card for future payments.',
    accentBg: 'bg-[#F2FAF7]',
    badgeBg: 'bg-[#D1FAE5] text-[#065F46]',
    cardImage: glam,
    cardAlt: 'Glam day Connect Nigeria gift card',
    pillText: '✓ Applied at checkout',
    pillDot: 'bg-[#1B7A10]',
  },
];

const QUICK_FACTS = [
  {
    title: 'Partial & repeat use',
    detail: 'Unused balance stays on your card until fully spent.',
  },
  {
    title: '₦0 transfer fee',
    detail: 'Gift full or partial balance to another user anytime.',
  },
  {
    title: 'Secure single-owner lock',
    detail: 'First redemption links the card safely to that account.',
  },
  {
    title: 'Instant delivery',
    detail: 'Codes and claim links are ready immediately after payment.',
  },
];

export function GiftCardHowItWorks({ onNavigate }: GiftCardHowItWorksProps) {
  return (
    <section
      aria-labelledby="gift-cards-how-it-works-heading"
      className="w-full rounded-[20px] bg-white border border-[#E6EAE4] p-[24px] md:p-[36px] flex flex-col gap-[28px]"
    >
      {/* Section header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px]">
        <div className="flex flex-col gap-[8px] max-w-[600px]">
          <span className="inline-flex items-center w-fit rounded-full bg-[#E6F6E2] px-[12px] py-[4px] font-archivo font-semibold text-[12px] tracking-[0.03em] text-[#1B6B12]">
            HOW GIFT CARDS WORK
          </span>
          <h2
            id="gift-cards-how-it-works-heading"
            className="font-archivo font-semibold text-[26px] md:text-[30px] leading-[1.18] tracking-[-0.02em] text-[#010817]"
          >
            Simple to buy, effortless to share, flexible to spend
          </h2>
          <p className="font-archivo font-normal text-[14.5px] leading-[1.5] text-[#6c727f]">
            New to Connect Nigeria Gift Cards? Here is how you can purchase, share, and redeem them
            across our services in three quick steps.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-[10px] shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('02-buy')}
            className="h-[42px] px-[18px] rounded-[10px] bg-[#1b7a10] hover:bg-[#166b0d] text-white font-archivo font-semibold text-[14px] transition-colors cursor-pointer"
          >
            Buy a gift card
          </button>
          <button
            type="button"
            onClick={() => onNavigate('19-gift-select')}
            className="h-[42px] px-[18px] rounded-[10px] bg-[#F6F7F4] hover:bg-[#EAECE6] text-[#010817] font-archivo font-medium text-[14px] transition-colors cursor-pointer"
          >
            Gift an existing card
          </button>
        </div>
      </div>

      {/* 3-column step cards featuring real Connect Nigeria gift card images */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px] w-full">
        {HOW_IT_WORKS_STEPS.map((step) => (
          <article
            key={step.number}
            className={`${step.accentBg} rounded-[16px] border border-[#E8ECE6] flex flex-col justify-between overflow-hidden transition-shadow hover:shadow-sm`}
          >
            {/* Copy block at top */}
            <div className="p-[22px] pb-[14px] flex flex-col gap-[10px]">
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex items-center rounded-full px-[10px] py-[3px] font-archivo font-semibold text-[11.5px] tracking-[0.04em] ${step.badgeBg}`}
                >
                  {step.eyebrow}
                </span>
                <span className="font-archivo font-bold text-[13px] text-[#94A3B8]">
                  {step.number} / 03
                </span>
              </div>

              <h3 className="font-archivo font-semibold text-[18px] leading-[1.25] text-[#010817]">
                {step.title}
              </h3>

              <p className="font-archivo font-normal text-[13.5px] leading-[1.55] text-[#4F5A52]">
                {step.description}
              </p>
            </div>

            {/* Real gift card artwork anchored at bottom */}
            <div className="px-[18px] pb-[18px] pt-[6px]">
              <div className="relative w-full aspect-[1.58/1] overflow-hidden rounded-[14px] shadow-[0_14px_30px_-14px_rgba(14,27,18,0.45)] ring-1 ring-black/10">
                <img
                  src={step.cardImage}
                  alt={step.cardAlt}
                  className="size-full object-cover"
                />
                {/* Connect Nigeria card watermark */}
                <div className="absolute left-[14px] top-[12px] flex flex-col leading-[0.92] font-archivo font-bold tracking-[-0.03em] text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)] select-none">
                  <span className="text-[13px] lowercase">connect</span>
                  <span className="text-[13px] lowercase">nigeria</span>
                </div>
                {/* Step highlight pill */}
                <div className="absolute left-[12px] bottom-[12px] inline-flex items-center gap-[7px] rounded-full bg-white/95 backdrop-blur-xs px-[12px] py-[5px] shadow-sm">
                  <span aria-hidden="true" className={`size-[7px] rounded-full ${step.pillDot}`} />
                  <span className="font-archivo font-bold text-[12.5px] text-[#0E1B12] tracking-[-0.01em]">
                    {step.pillText}
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Educational quick-facts footer strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[12px] pt-[4px] border-t border-[#EDF0EB]">
        {QUICK_FACTS.map((fact) => (
          <div key={fact.title} className="flex items-start gap-[10px] pt-[14px]">
            <span
              aria-hidden="true"
              className="mt-[2px] flex size-[20px] shrink-0 items-center justify-center rounded-full bg-[#E6F6E2] text-[#1B7A10] text-[12px] font-bold"
            >
              ✓
            </span>
            <div className="flex flex-col gap-[2px]">
              <p className="font-archivo font-semibold text-[13.5px] text-[#010817]">
                {fact.title}
              </p>
              <p className="font-archivo font-normal text-[12.5px] leading-[1.4] text-[#6c727f]">
                {fact.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
