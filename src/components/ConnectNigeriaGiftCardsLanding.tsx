import { useState } from 'react';
import {
  GIFT_CARD_3D_ICONS,
  GIFT_CARD_CATALOG,
  GIFT_CARD_CATEGORIES,
  HERO_FEATURED_CARDS,
  type GiftCardCatalogDesign,
  type GiftCardGalleryCategory,
} from '../data/giftCardCatalog';

interface ConnectNigeriaGiftCardsLandingProps {
  onSelectCardDesign: (design: GiftCardCatalogDesign) => void;
}

const WHAT_IT_IS_ITEMS = [
  {
    icon: GIFT_CARD_3D_ICONS.gift,
    title: 'Pays for Connect Nigeria',
    description:
      'Covers Business Listings, Deals, Club Connect memberships, ConnectCRM plans, Advertise, and Quote Request — in full or in part.',
  },
  {
    icon: GIFT_CARD_3D_ICONS.priceTag,
    title: 'Pick the amount',
    description:
      '₦1,000, ₦2,500, ₦5,000, ₦10,000, ₦25,000, ₦50,000, or ₦100,000 — choose what fits your budget.',
  },
  {
    icon: GIFT_CARD_3D_ICONS.padlock,
    title: 'Its own code',
    description:
      'Every card has a unique code like CN-8R3D-6T5W and keeps its own remaining balance until fully spent.',
  },
  {
    icon: GIFT_CARD_3D_ICONS.handshake,
    title: 'Share it out',
    description:
      'Transfer full ownership or split part of a card into a new code for a friend or business partner at ₦0 fee.',
  },
];

const QUICK_STEPS = [
  {
    num: '1',
    title: 'Pick a card',
    description: 'Choose one of 20 celebratory designs, pick an amount, and add a personal note.',
  },
  {
    num: '2',
    title: 'Pay',
    description: 'Pay securely by bank card or transfer. Your receipt lands straight in your email.',
  },
  {
    num: '3',
    title: 'Send it',
    description: 'Share the claim link on WhatsApp, copy the code, or let us email it directly for you.',
  },
  {
    num: '4',
    title: 'They use it',
    description: 'They enter the code at checkout on Connect Nigeria to pay for plans, listings, or deals.',
  },
];

const GIFT_CARD_FAQS = [
  {
    q: 'What can a Connect Nigeria gift card pay for?',
    a: 'You can spend a Connect Nigeria gift card across eligible Connect Nigeria services — including Club Connect memberships, ConnectCRM plans, Double December deals, Advertise packages, Business Listings, and Quote Request plans.',
  },
  {
    q: 'Who can I give one to?',
    a: 'Anyone — a business owner, entrepreneur, colleague, friend, or yourself. If you buy for yourself, it appears immediately in your Active Gift Cards dashboard.',
  },
  {
    q: 'How much can I put on a card?',
    a: 'Choose from ₦1,000, ₦2,500, ₦5,000, ₦10,000, ₦25,000, ₦50,000, or ₦100,000. Any unused balance carries over automatically to your next checkout.',
  },
  {
    q: 'How do they get it?',
    a: 'You can enter their email so we send the card and code directly with your name on it, or choose to give it yourself and share the generated claim link or CN-XXXX-XXXX code on WhatsApp.',
  },
  {
    q: 'Can a card be split or transferred?',
    a: 'Yes. From your Active Gift Cards page, you can transfer full ownership of a card or split off a custom partial amount into a new code for someone else with ₦0 transfer fee.',
  },
  {
    q: 'Do I need an account to buy or use one?',
    a: 'You need a free Connect Nigeria account to purchase, manage, or redeem a gift card. The first successful redemption securely links the card to that account.',
  },
];

function BrandCardWatermark({ tone }: { tone: 'white' | 'ink' }) {
  return (
    <div
      className={`flex flex-col leading-[0.92] font-archivo font-bold tracking-[-0.03em] select-none ${
        tone === 'white'
          ? 'text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]'
          : 'text-[#0E1B12]'
      }`}
    >
      <span className="text-[13px] sm:text-[14px] lowercase">connect</span>
      <span className="text-[13px] sm:text-[14px] lowercase">nigeria</span>
    </div>
  );
}

export function ConnectNigeriaGiftCardsLanding({
  onSelectCardDesign,
}: ConnectNigeriaGiftCardsLandingProps) {
  const [activeCategory, setActiveCategory] = useState<GiftCardGalleryCategory>('all');
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  const visibleCards =
    activeCategory === 'all'
      ? GIFT_CARD_CATALOG
      : GIFT_CARD_CATALOG.filter((card) => card.category === activeCategory);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full bg-white text-[#0E1B12] font-archivo">
      {/* 1. HERO BAND (Deep forest emerald #0D3A2B matching newquotev02 visual direction) */}
      <section className="relative overflow-hidden bg-[#0D3A2B] text-white">
        {/* Subtle festive fairy-light top border */}
        <div
          aria-hidden="true"
          className="h-[10px] w-full opacity-80"
          style={{
            backgroundImage:
              'radial-gradient(circle at 12px 5px, #E04F3E 3px, transparent 3.5px), radial-gradient(circle at 44px 5px, #F6C945 3px, transparent 3.5px), radial-gradient(circle at 76px 5px, #FFFFFF 3px, transparent 3.5px), radial-gradient(circle at 108px 5px, #93C914 3px, transparent 3.5px)',
            backgroundSize: '128px 10px',
            backgroundRepeat: 'repeat-x',
          }}
        />

        {/* Soft lime radial ambient glow behind the fanned cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-6 h-[420px] w-[420px] rounded-full bg-[#35BB25]/22 blur-[110px]"
        />

        <div className="mx-auto max-w-[1280px] px-[20px] md:px-[48px] py-[56px] md:py-[84px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-[44px] lg:gap-[32px]">
            {/* Left Copy */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <h1 className="font-archivo font-bold text-[44px] sm:text-[56px] lg:text-[64px] leading-[1.03] tracking-[-0.035em] text-white">
                Gift someone
                <br />a Connect Nigeria card.
              </h1>

              <p className="mt-[20px] max-w-[490px] text-[16.5px] sm:text-[18px] leading-[1.55] text-white/80">
                A Connect Nigeria gift card pays for Deals, Club Connect memberships, ConnectCRM
                plans, Advertisements, and Quote Request — so the people and businesses you know can
                grow faster.
              </p>

              <div className="mt-[28px] flex flex-wrap items-center gap-[12px]">
                <button
                  type="button"
                  onClick={() => scrollToSection('cards')}
                  className="inline-flex h-[48px] items-center justify-center rounded-full bg-white px-[26px] text-[15px] font-semibold text-[#0E1B12] transition-transform hover:bg-white/90 active:scale-[0.98] cursor-pointer"
                >
                  Pick a card
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('how')}
                  className="inline-flex h-[48px] items-center justify-center rounded-full bg-transparent px-[24px] text-[15px] font-medium text-white ring-1 ring-inset ring-white/30 transition-colors hover:bg-white/10 cursor-pointer"
                >
                  How it works
                </button>
              </div>

              <p className="mt-[18px] text-[13px] text-white/65">
                From ₦1,000. Spendable across Connect Nigeria &amp; Quote Request services.
              </p>
            </div>

            {/* Right Fanned 3-Card Visual Stack */}
            <div className="lg:col-span-6 relative mx-auto w-full max-w-[520px] h-[300px] sm:h-[360px]">
              {/* Back-left card: New Year in Lagos */}
              <div
                onClick={() =>
                  onSelectCardDesign(
                    GIFT_CARD_CATALOG.find((c) => c.id === 'newyear-lagos') || GIFT_CARD_CATALOG[0]
                  )
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onSelectCardDesign(
                      GIFT_CARD_CATALOG.find((c) => c.id === 'newyear-lagos') ||
                        GIFT_CARD_CATALOG[0]
                    );
                  }
                }}
                className="absolute left-0 top-[14px] w-[58%] aspect-[1.58/1] -rotate-[8deg] rounded-[18px] overflow-hidden shadow-[0_28px_60px_-20px_rgba(0,0,0,0.65)] ring-1 ring-white/15 transition-transform duration-300 hover:-rotate-[5deg] hover:scale-[1.02] cursor-pointer"
              >
                <img
                  src={HERO_FEATURED_CARDS.left.image}
                  alt={HERO_FEATURED_CARDS.left.title}
                  className="size-full object-cover"
                />
                <div className="absolute left-[14px] top-[12px]">
                  <BrandCardWatermark tone="white" />
                </div>
              </div>

              {/* Back-right card: Glam day */}
              <div
                onClick={() =>
                  onSelectCardDesign(
                    GIFT_CARD_CATALOG.find((c) => c.id === 'glam') || GIFT_CARD_CATALOG[0]
                  )
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onSelectCardDesign(
                      GIFT_CARD_CATALOG.find((c) => c.id === 'glam') || GIFT_CARD_CATALOG[0]
                    );
                  }
                }}
                className="absolute right-0 top-[2px] w-[58%] aspect-[1.58/1] rotate-[7deg] rounded-[18px] overflow-hidden shadow-[0_28px_60px_-20px_rgba(0,0,0,0.65)] ring-1 ring-white/15 transition-transform duration-300 hover:rotate-[4deg] hover:scale-[1.02] cursor-pointer"
              >
                <img
                  src={HERO_FEATURED_CARDS.right.image}
                  alt={HERO_FEATURED_CARDS.right.title}
                  className="size-full object-cover"
                />
                <div className="absolute left-[14px] top-[12px]">
                  <BrandCardWatermark tone="white" />
                </div>
              </div>

              {/* Front featured card: Merry Christmas with ₦10,000 pill */}
              <div
                onClick={() =>
                  onSelectCardDesign(
                    GIFT_CARD_CATALOG.find((c) => c.id === 'christmas-present') ||
                      GIFT_CARD_CATALOG[0]
                  )
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onSelectCardDesign(
                      GIFT_CARD_CATALOG.find((c) => c.id === 'christmas-present') ||
                        GIFT_CARD_CATALOG[0]
                    );
                  }
                }}
                className="absolute left-[14%] bottom-[6px] z-10 w-[72%] aspect-[1.58/1] rounded-[20px] overflow-hidden shadow-[0_34px_70px_-20px_rgba(0,0,0,0.75)] ring-1 ring-white/20 transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <img
                  src={HERO_FEATURED_CARDS.front.image}
                  alt={HERO_FEATURED_CARDS.front.title}
                  className="size-full object-cover"
                />
                <div className="absolute left-[18px] top-[16px]">
                  <BrandCardWatermark tone="white" />
                </div>
                <div className="absolute left-[16px] bottom-[16px] inline-flex items-center gap-[8px] rounded-full bg-white px-[14px] py-[6px] shadow-md">
                  <span
                    aria-hidden="true"
                    className="size-[8px] rounded-full border-2 border-[#0E1B12]"
                  />
                  <span className="font-archivo font-bold text-[15px] sm:text-[17px] text-[#0E1B12] tracking-[-0.02em]">
                    ₦10,000
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT IT IS SECTION (4 soft-cream cards with downloaded 3D icons) */}
      <section id="what" className="scroll-mt-20 bg-white py-[64px] md:py-[96px]">
        <div className="mx-auto max-w-[1280px] px-[20px] md:px-[48px]">
          <div className="max-w-[640px]">
            <p className="text-[13px] font-semibold text-[#1B7A3A]">What it is</p>
            <h2 className="mt-[10px] font-archivo font-bold text-[34px] sm:text-[44px] leading-[1.08] tracking-[-0.03em] text-[#0E1B12]">
              Credit for Connect Nigeria services
            </h2>
            <p className="mt-[14px] text-[16.5px] leading-[1.55] text-[#4F5A52]">
              A gift card puts instant spending power in someone’s hands — whether they are listing
              a business, joining Club Connect, activating ConnectCRM, or grabbing a deal.
            </p>
          </div>

          <div className="mt-[40px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px]">
            {WHAT_IT_IS_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-[20px] bg-[#FBF7EF] p-[26px] border border-[#F0E9DA] flex flex-col gap-[14px]"
              >
                <img
                  src={item.icon}
                  alt=""
                  className="size-[52px] object-contain"
                />
                <h3 className="font-archivo font-semibold text-[18px] leading-[1.25] text-[#0E1B12]">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[#4F5A52]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PICK A CARD GALLERY SECTION (20 cards + 5 category filter pills on #FBF7EF) */}
      <section id="cards" className="scroll-mt-20 bg-[#FBF7EF] py-[64px] md:py-[96px]">
        <div className="mx-auto max-w-[1280px] px-[20px] md:px-[48px]">
          <div className="max-w-[620px]">
            <p className="text-[13px] font-semibold text-[#1B7A3A]">20 cards</p>
            <h2 className="mt-[10px] font-archivo font-bold text-[34px] sm:text-[44px] leading-[1.08] tracking-[-0.03em] text-[#0E1B12]">
              Pick a card
            </h2>
            <p className="mt-[12px] text-[16.5px] leading-[1.55] text-[#4F5A52]">
              Every card works the same way across Connect Nigeria. Pick the design that fits the
              moment.
            </p>
          </div>

          {/* Category filter pills */}
          <div className="mt-[28px] flex flex-wrap items-center gap-[8px]">
            {GIFT_CARD_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-[8px] rounded-full px-[16px] py-[9px] text-[13.5px] font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#0E1B12] text-white'
                      : 'bg-white text-[#374151] ring-1 ring-inset ring-[#E5DFD2] hover:bg-[#F4EFE4]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[12px] ${
                      isSelected ? 'text-white/70' : 'text-[#6B7280]'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 20-Card Gallery Grid */}
          <div className="mt-[32px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[20px] gap-y-[28px]">
            {visibleCards.map((card) => (
              <div key={card.id} className="group flex flex-col gap-[12px]">
                <button
                  type="button"
                  onClick={() => onSelectCardDesign(card)}
                  className="relative w-full aspect-[1.58/1] overflow-hidden rounded-[16px] bg-white shadow-[0_10px_28px_-14px_rgba(14,27,18,0.35)] ring-1 ring-black/8 text-left transition-transform duration-200 group-hover:-translate-y-1 cursor-pointer"
                >
                  <img
                    src={card.image}
                    alt={`${card.title} gift card`}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-[14px] top-[12px]">
                    <BrandCardWatermark tone={card.logoTone} />
                  </div>
                </button>

                <div className="flex items-center justify-between gap-[10px] px-[2px]">
                  <p className="font-archivo font-semibold text-[15px] text-[#0E1B12] truncate">
                    {card.title}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectCardDesign(card)}
                    className="inline-flex h-[32px] shrink-0 items-center justify-center rounded-full bg-[#1B7A10] hover:bg-[#166B0D] px-[16px] text-[13px] font-semibold text-white transition-colors cursor-pointer"
                  >
                    Buy
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS SECTION (4-step Sent in a minute) */}
      <section id="how" className="scroll-mt-20 bg-white py-[64px] md:py-[96px]">
        <div className="mx-auto max-w-[1280px] px-[20px] md:px-[48px]">
          <div className="max-w-[620px]">
            <p className="text-[13px] font-semibold text-[#1B7A3A]">How it works</p>
            <h2 className="mt-[10px] font-archivo font-bold text-[34px] sm:text-[44px] leading-[1.08] tracking-[-0.03em] text-[#0E1B12]">
              Sent in a minute
            </h2>
            <p className="mt-[12px] text-[16.5px] leading-[1.55] text-[#4F5A52]">
              You need a free Connect Nigeria account to buy. Whoever gets the card uses it right
              at checkout.
            </p>
          </div>

          <div className="mt-[36px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
            {QUICK_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-[18px] bg-[#FAFAF8] border border-[#ECEEE9] p-[24px] flex flex-col gap-[12px]"
              >
                <span className="inline-flex size-[36px] items-center justify-center rounded-full bg-[#0D3A2B] font-archivo font-bold text-[14px] text-[#C8F064]">
                  {step.num}
                </span>
                <h3 className="font-archivo font-semibold text-[18px] text-[#0E1B12]">
                  {step.title}
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[#4F5A52]">{step.description}</p>
              </div>
            ))}
          </div>

          <p className="mt-[22px] text-[13.5px] text-[#6B7280]">
            Valid across Connect Nigeria Deals, Club Connect, ConnectCRM, Advertise, and Quote
            Request. Enter your code at checkout to apply.
          </p>
        </div>
      </section>

      {/* 6. FAQ SECTION (Interactive 6-question accordion) */}
      <section id="faq" className="scroll-mt-24 bg-[#FBF7EF] py-[64px] md:py-[96px]">
        <div className="mx-auto max-w-[1280px] px-[20px] md:px-[48px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[36px] lg:gap-[56px]">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-semibold text-[#1B7A3A]">FAQ</p>
              <h2 className="mt-[10px] font-archivo font-bold text-[34px] sm:text-[44px] leading-[1.08] tracking-[-0.03em] text-[#0E1B12]">
                Gift card questions
              </h2>
              <p className="mt-[14px] text-[16px] leading-[1.55] text-[#4F5A52]">
                Still stuck? Reach out to Connect Nigeria Support and a real person will help you
                right away.
              </p>
            </div>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-[#E4DDD0] border-y border-[#E4DDD0]">
                {GIFT_CARD_FAQS.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <li key={item.q}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-[20px] py-[20px] text-left font-archivo font-semibold text-[17px] text-[#0E1B12] cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          className={`size-[20px] shrink-0 text-[#4F5A52] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        >
                          <path
                            d="M5 7.5L10 12.5L15 7.5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                      {isOpen && (
                        <p className="pb-[20px] pr-[28px] text-[15px] leading-[1.6] text-[#4F5A52]">
                          {item.a}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLOSING DARK FOREST CTA BAND */}
      <section className="relative overflow-hidden bg-[#0D3A2B] py-[72px] md:py-[104px] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[320px] w-[540px] rounded-full bg-[#35BB25]/15 blur-[110px]"
        />
        <div className="relative mx-auto max-w-[1280px] px-[20px] md:px-[48px] text-center">
          <h2 className="mx-auto max-w-[740px] font-archivo font-bold text-[36px] sm:text-[48px] md:text-[56px] leading-[1.06] tracking-[-0.035em]">
            Dash someone something that opens doors.
          </h2>
          <p className="mx-auto mt-[16px] max-w-[460px] text-[17px] text-white/80">
            Pick a card, add a note and send it today.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('cards')}
            className="mt-[32px] inline-flex h-[54px] items-center justify-center rounded-full bg-white px-[32px] text-[15.5px] font-semibold text-[#0E1B12] transition-transform hover:bg-white/90 active:scale-[0.98] cursor-pointer"
          >
            Pick a card
          </button>
        </div>
      </section>
    </div>
  );
}
