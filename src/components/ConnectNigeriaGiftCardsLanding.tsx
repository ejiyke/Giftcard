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
    description:
      'Choose one of 21 celebratory designs, pick an amount, and add a personal note.',
  },
  {
    num: '2',
    title: 'Pay',
    description:
      'Pay securely by bank card or transfer. Your receipt lands straight in your email.',
  },
  {
    num: '3',
    title: 'Send it',
    description:
      'Share the claim link on WhatsApp, copy the code, or let us email it directly for you.',
  },
  {
    num: '4',
    title: 'They use it',
    description:
      'They enter the code at checkout on Connect Nigeria to pay for plans, listings, or deals.',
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
    a: 'Yes. From your Gift Card Dashboard, you can transfer full ownership of a card or split off a custom partial amount into a new code for someone else with ₦0 transfer fee.',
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
          : 'text-[#0F172A]'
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
    <div className="w-full bg-white text-[#0F172A] font-archivo">
      {/* 1. HERO BAND (Connect Nigeria Official Deep Brand Green #005317 + #95D700 lime accent) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#005317] via-[#00611C] to-[#005317] text-white">
        {/* Soft signature Connect Nigeria lime ambient glow behind the fanned cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-4 h-[420px] w-[420px] rounded-full bg-[#95D700]/20 blur-[120px]"
        />

        <div className="mx-auto max-w-[1296px] px-[16px] sm:px-[24px] lg:px-[32px] py-[56px] md:py-[80px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-[40px] lg:gap-[32px]">
            {/* Left Copy */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <h1 className="font-archivo font-extrabold text-[42px] sm:text-[54px] lg:text-[64px] leading-[1.04] tracking-[-0.03em] text-white">
                Gift someone
                <br />a Connect Nigeria card.
              </h1>

              <p className="mt-[20px] max-w-[500px] font-lato text-[16.5px] sm:text-[18px] leading-[1.6] text-white/85">
                A Connect Nigeria gift card pays for Deals, Club Connect memberships, ConnectCRM
                plans, Advertisements, and Quote Request — so the people and businesses you know can
                grow faster.
              </p>

              <div className="mt-[28px] flex flex-wrap items-center gap-[12px]">
                <button
                  type="button"
                  onClick={() => scrollToSection('cards')}
                  className="inline-flex h-[48px] items-center justify-center rounded-[8px] bg-[#95D700] hover:bg-[#87C800] px-[28px] font-archivo text-[15px] font-bold text-[#0F172A] transition-colors active:scale-[0.98] cursor-pointer"
                >
                  Pick a card
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('how')}
                  className="inline-flex h-[48px] items-center justify-center rounded-[8px] bg-white/10 hover:bg-white/15 px-[24px] font-archivo text-[15px] font-semibold text-white ring-1 ring-inset ring-white/25 transition-colors cursor-pointer"
                >
                  How it works
                </button>
              </div>

              <p className="mt-[16px] font-lato text-[13.5px] text-white/70">
                From ₦1,000. Spendable across Connect Nigeria &amp; Quote Request services.
              </p>
            </div>

            {/* Right Fanned 3-Card Visual Stack */}
            <div className="lg:col-span-6 relative mx-auto w-full max-w-[520px] h-[300px] sm:h-[360px]">
              {/* Back-left card: Launch Your Business */}
              <div
                onClick={() =>
                  onSelectCardDesign(
                    GIFT_CARD_CATALOG.find((c) => c.id === HERO_FEATURED_CARDS.left.id) ||
                      GIFT_CARD_CATALOG[0]
                  )
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onSelectCardDesign(
                      GIFT_CARD_CATALOG.find((c) => c.id === HERO_FEATURED_CARDS.left.id) ||
                        GIFT_CARD_CATALOG[0]
                    );
                  }
                }}
                className="absolute left-0 top-[14px] w-[58%] aspect-[1.58/1] -rotate-[8deg] rounded-[16px] overflow-hidden shadow-[0_28px_60px_-20px_rgba(0,0,0,0.65)] ring-1 ring-white/15 transition-transform duration-300 hover:-rotate-[5deg] hover:scale-[1.02] cursor-pointer"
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

              {/* Back-right card: Hot Deals & Events */}
              <div
                onClick={() =>
                  onSelectCardDesign(
                    GIFT_CARD_CATALOG.find((c) => c.id === HERO_FEATURED_CARDS.right.id) ||
                      GIFT_CARD_CATALOG[0]
                  )
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onSelectCardDesign(
                      GIFT_CARD_CATALOG.find((c) => c.id === HERO_FEATURED_CARDS.right.id) ||
                        GIFT_CARD_CATALOG[0]
                    );
                  }
                }}
                className="absolute right-0 top-[2px] w-[58%] aspect-[1.58/1] rotate-[7deg] rounded-[16px] overflow-hidden shadow-[0_28px_60px_-20px_rgba(0,0,0,0.65)] ring-1 ring-white/15 transition-transform duration-300 hover:rotate-[4deg] hover:scale-[1.02] cursor-pointer"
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

              {/* Front featured card: Double December 2X with ₦10,000 pill */}
              <div
                onClick={() =>
                  onSelectCardDesign(
                    GIFT_CARD_CATALOG.find((c) => c.id === HERO_FEATURED_CARDS.front.id) ||
                      GIFT_CARD_CATALOG[0]
                  )
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onSelectCardDesign(
                      GIFT_CARD_CATALOG.find((c) => c.id === HERO_FEATURED_CARDS.front.id) ||
                        GIFT_CARD_CATALOG[0]
                    );
                  }
                }}
                className="absolute left-[14%] bottom-[6px] z-10 w-[72%] aspect-[1.58/1] rounded-[16px] overflow-hidden shadow-[0_34px_70px_-20px_rgba(0,0,0,0.75)] ring-1 ring-white/20 transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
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
                    className="size-[8px] rounded-full bg-[#00882A]"
                  />
                  <span className="font-archivo font-bold text-[15px] sm:text-[17px] text-[#0F172A] tracking-[-0.02em]">
                    ₦10,000
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT IT IS SECTION (Connect Nigeria #F4F7F1 mint cards + 3D icons) */}
      <section id="what" className="scroll-mt-20 bg-white py-[56px] md:py-[80px]">
        <div className="mx-auto max-w-[1296px] px-[16px] sm:px-[24px] lg:px-[32px]">
          <div className="max-w-[640px]">
            <p className="font-archivo text-[13px] font-bold uppercase tracking-[0.06em] text-[#00882A]">
              What it is
            </p>
            <h2 className="mt-[10px] font-archivo font-bold text-[32px] sm:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#0F172A]">
              Credit for Connect Nigeria services
            </h2>
            <p className="mt-[12px] font-lato text-[16px] leading-[1.6] text-[#3F4A3C]">
              A gift card puts instant spending power in someone’s hands — whether they are listing
              a business, joining Club Connect, activating ConnectCRM, or grabbing a deal.
            </p>
          </div>

          <div className="mt-[36px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px]">
            {WHAT_IT_IS_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-[16px] bg-[#F4F7F1] p-[24px] border border-[#E5E7EB] flex flex-col gap-[14px]"
              >
                <img src={item.icon} alt="" className="size-[52px] object-contain" />
                <h3 className="font-archivo font-bold text-[18px] leading-[1.25] text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="font-lato text-[14.5px] leading-[1.6] text-[#3F4A3C]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PICK A CARD GALLERY SECTION (Connect Nigeria #F4F7F1 surface) */}
      <section id="cards" className="scroll-mt-20 bg-[#F4F7F1] py-[56px] md:py-[80px]">
        <div className="mx-auto max-w-[1296px] px-[16px] sm:px-[24px] lg:px-[32px]">
          <div className="max-w-[620px]">
            <p className="font-archivo text-[13px] font-bold uppercase tracking-[0.06em] text-[#00882A]">
              {GIFT_CARD_CATALOG.length} cards
            </p>
            <h2 className="mt-[10px] font-archivo font-bold text-[32px] sm:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#0F172A]">
              Pick a card
            </h2>
            <p className="mt-[12px] font-lato text-[16px] leading-[1.6] text-[#3F4A3C]">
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
                  className={`inline-flex items-center gap-[8px] rounded-full px-[16px] py-[9px] font-archivo text-[13.5px] font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#005317] text-white'
                      : 'bg-white text-[#3F4A3C] ring-1 ring-inset ring-[#D7DCE0] hover:bg-[#F2FCE2] hover:text-[#005317]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[12px] ${
                      isSelected ? 'text-[#95D700]' : 'text-[#6F7A6B]'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Card Gallery Grid */}
          <div className="mt-[32px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[20px] gap-y-[28px]">
            {visibleCards.map((card) => (
              <div key={card.id} className="group flex flex-col gap-[12px]">
                <button
                  type="button"
                  onClick={() => onSelectCardDesign(card)}
                  className="relative w-full aspect-[1.58/1] overflow-hidden rounded-[16px] bg-white shadow-[0_10px_28px_-14px_rgba(15,23,42,0.3)] ring-1 ring-black/8 text-left transition-transform duration-200 group-hover:-translate-y-1 cursor-pointer"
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
                  <p className="font-archivo font-semibold text-[15px] text-[#0F172A] truncate">
                    {card.title}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectCardDesign(card)}
                    className="inline-flex h-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#95D700] hover:bg-[#87C800] px-[16px] font-archivo text-[13px] font-bold text-[#0F172A] transition-colors cursor-pointer"
                  >
                    Buy
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS SECTION (4-step Sent in a minute) */}
      <section id="how" className="scroll-mt-20 bg-white py-[56px] md:py-[80px]">
        <div className="mx-auto max-w-[1296px] px-[16px] sm:px-[24px] lg:px-[32px]">
          <div className="max-w-[620px]">
            <p className="font-archivo text-[13px] font-bold uppercase tracking-[0.06em] text-[#00882A]">
              How it works
            </p>
            <h2 className="mt-[10px] font-archivo font-bold text-[32px] sm:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#0F172A]">
              Sent in a minute
            </h2>
            <p className="mt-[12px] font-lato text-[16px] leading-[1.6] text-[#3F4A3C]">
              You need a free Connect Nigeria account to buy. Whoever gets the card uses it right
              at checkout.
            </p>
          </div>

          <div className="mt-[36px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px]">
            {QUICK_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-[16px] bg-[#F4F7F1] border border-[#E5E7EB] p-[24px] flex flex-col gap-[12px]"
              >
                <span className="inline-flex size-[36px] items-center justify-center rounded-full bg-[#005317] font-archivo font-bold text-[14px] text-[#95D700]">
                  {step.num}
                </span>
                <h3 className="font-archivo font-bold text-[18px] text-[#0F172A]">
                  {step.title}
                </h3>
                <p className="font-lato text-[14.5px] leading-[1.6] text-[#3F4A3C]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-[22px] font-lato text-[13.5px] text-[#6F7A6B]">
            Valid across Connect Nigeria Deals, Club Connect, ConnectCRM, Advertise, and Quote
            Request. Enter your code at checkout to apply.
          </p>
        </div>
      </section>

      {/* 5. FAQ SECTION (Interactive 6-question accordion on #F4F7F1) */}
      <section id="faq" className="scroll-mt-24 bg-[#F4F7F1] py-[56px] md:py-[80px]">
        <div className="mx-auto max-w-[1296px] px-[16px] sm:px-[24px] lg:px-[32px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[48px]">
            <div className="lg:col-span-5">
              <p className="font-archivo text-[13px] font-bold uppercase tracking-[0.06em] text-[#00882A]">
                FAQ
              </p>
              <h2 className="mt-[10px] font-archivo font-bold text-[32px] sm:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#0F172A]">
                Gift card questions
              </h2>
              <p className="mt-[14px] font-lato text-[16px] leading-[1.6] text-[#3F4A3C]">
                Still stuck? Reach out to Connect Nigeria Support and a real person will help you
                right away.
              </p>
            </div>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-[#D7DCE0] border-y border-[#D7DCE0]">
                {GIFT_CARD_FAQS.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <li key={item.q}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-[20px] py-[20px] text-left font-archivo font-semibold text-[17px] text-[#0F172A] cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          className={`size-[20px] shrink-0 text-[#00882A] transition-transform duration-200 ${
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
                        <p className="pb-[20px] pr-[28px] font-lato text-[15px] leading-[1.6] text-[#3F4A3C]">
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

      {/* 6. CLOSING CONNECT NIGERIA DEEP GREEN CTA BAND (#005317 + #95D700 lime CTA) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#005317] via-[#00611C] to-[#005317] py-[64px] md:py-[96px] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[320px] w-[540px] rounded-full bg-[#95D700]/16 blur-[110px]"
        />
        <div className="relative mx-auto max-w-[1296px] px-[16px] sm:px-[24px] lg:px-[32px] text-center">
          <h2 className="mx-auto max-w-[740px] font-archivo font-extrabold text-[34px] sm:text-[46px] md:text-[54px] leading-[1.06] tracking-[-0.03em]">
            Dash someone something that opens doors.
          </h2>
          <p className="mx-auto mt-[16px] max-w-[460px] font-lato text-[17px] text-white/85">
            Pick a card, add a note and send it today.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('cards')}
            className="mt-[28px] inline-flex h-[52px] items-center justify-center rounded-[8px] bg-[#95D700] hover:bg-[#87C800] px-[32px] font-archivo text-[15.5px] font-bold text-[#0F172A] transition-colors active:scale-[0.98] cursor-pointer"
          >
            Pick a card
          </button>
        </div>
      </section>
    </div>
  );
}
