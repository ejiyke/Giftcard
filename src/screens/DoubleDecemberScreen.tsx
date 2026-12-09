import { useState } from 'react';
import cartIcon from '../assets/double-december/cart-icon.svg';
import cartWhite from '../assets/double-december/cart-white.svg';
import checkGreen from '../assets/double-december/check-green.svg';
import christmasOrnament from '../assets/double-december/christmas-ornament.png';
import cnLogo from '../assets/double-december/cn-logo.png';
import ctaGifts from '../assets/double-december/cta-gifts.png';
import ctaTree from '../assets/double-december/cta-tree.png';
import doubleDecemberLogo from '../assets/double-december/double-december-logo.png';
import footerCalendar from '../assets/double-december/footer-calendar.svg';
import giftGold from '../assets/double-december/gift-gold.svg';
import heroBg from '../assets/double-december/hero-bg.png';
import heroGiftBtn from '../assets/double-december/hero-gift-btn.svg';
import heroSanta from '../assets/double-december/hero-santa.png';
import offerBenefits from '../assets/double-december/offer-benefits.svg';
import offerImpact from '../assets/double-december/offer-impact.svg';
import offerPayment from '../assets/double-december/offer-payment.svg';
import offerWoman from '../assets/double-december/offer-woman.png';
import plusCircle from '../assets/double-december/plus-circle.svg';
import sparkleGold from '../assets/double-december/sparkle-gold.svg';
import step1Icon from '../assets/double-december/step-1.svg';
import step2Icon from '../assets/double-december/step-2.svg';
import step3Icon from '../assets/double-december/step-3.svg';
import { ActionButton } from '../components/Buttons';
import { GiftCardVisual } from '../components/GiftCardVisual';
import {
  DOUBLE_DECEMBER_FAQS,
  DOUBLE_DECEMBER_PLANS,
  type DoubleDecemberPlan,
} from '../data/doubleDecember';
import { DENOMINATIONS, formatNaira } from '../data/giftCards';
import type {
  CheckoutOrder,
  Denomination,
  PurchaseRecipientType,
  ScreenId,
} from '../types/giftCard';

interface DoubleDecemberScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onStartCheckout: (order: CheckoutOrder) => void;
  onSelectGiftCardDenom?: (denom: Denomination) => void;
}

interface CartEntry {
  plan: DoubleDecemberPlan;
  qty: number;
}

const PLAN_SECTIONS: {
  id: string;
  group: DoubleDecemberPlan['group'];
  eyebrow: string;
  subtitle: string;
}[] = [
  {
    id: 'dd-quote-request',
    group: 'Quote Request',
    eyebrow: 'QUOTE REQUEST',
    subtitle:
      'Every plan comes with double the benefits this holiday season. Launch pricing: half off every plan!',
  },
  {
    id: 'dd-clubconnect',
    group: 'ClubConnect',
    eyebrow: 'CLUBCONNECT',
    subtitle:
      'Every plan comes with double the benefits this holiday season. Buy one plan, get an identical plan free!',
  },
  {
    id: 'dd-adverts',
    group: 'Adverts',
    eyebrow: 'ADVERTS',
    subtitle:
      'Every plan comes with double the benefits this holiday season. Buy one month, get another free!',
  },
  {
    id: 'dd-featured-listing',
    group: 'Featured Listing',
    eyebrow: 'FEATURED LISTING',
    subtitle:
      'Every plan comes with double the benefits this holiday season. Buy one month, get another free!',
  },
];

export function DoubleDecemberScreen({
  onNavigate,
  onStartCheckout,
  onSelectGiftCardDenom,
}: DoubleDecemberScreenProps) {
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [purchasedFor, setPurchasedFor] = useState<PurchaseRecipientType>('self');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showTermsModal, setShowTermsModal] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPayable = cart.reduce((sum, item) => sum + item.plan.price * item.qty, 0);
  const totalValue2x = cart.reduce((sum, item) => sum + item.plan.value2x * item.qty, 0);

  const addToCart = (plan: DoubleDecemberPlan) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.plan.id === plan.id);
      if (existing) {
        return prev.map((e) => (e.plan.id === plan.id ? { ...e, qty: e.qty + 1 } : e));
      }
      return [...prev, { plan, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (planId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) => (e.plan.id === planId ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0)
    );
  };

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCheckoutCart = () => {
    if (cart.length === 0) return;
    const trimmedEmail = recipientEmail.trim();
    if (
      purchasedFor === 'other' &&
      trimmedEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      setEmailError('Enter a valid email or leave blank to generate a shareable link & code.');
      return;
    }
    setEmailError(null);

    const summaryTitle =
      cart.length === 1
        ? `Double December X2 — ${cart[0].plan.name}${cart[0].qty > 1 ? ` ×${cart[0].qty}` : ''}`
        : `Double December X2 Bundle (${totalItems} plans)`;

    onStartCheckout({
      title: summaryTitle,
      category: 'Double December X2',
      orderId: `DD2X-${Math.floor(10000 + Math.random() * 90000)}`,
      vendor: 'Connect Nigeria Christmas Sale',
      total: totalPayable,
      purchasedFor,
      recipientEmail: purchasedFor === 'other' && trimmedEmail ? trimmedEmail : undefined,
      giftNote: purchasedFor === 'other' && giftNote.trim() ? giftNote.trim() : undefined,
    });
  };

  return (
    <div className="min-h-screen bg-[#fbfaf9] text-[#010817] font-archivo flex flex-col">
      {/* Header (Figma node 952:942) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-[8px] border-b border-[#f5bb1c]/20">
        <div className="mx-auto flex h-[65px] max-w-[1440px] items-center justify-between px-[20px] lg:px-[72px]">
          <button
            type="button"
            onClick={() => onNavigate('23-cn-landing')}
            className="h-[40px] w-[142px] overflow-hidden cursor-pointer shrink-0"
            aria-label="Connect Nigeria Home"
          >
            <img src={cnLogo} alt="ConnectNigeria.com" className="h-full w-full object-contain" />
          </button>

          <div className="hidden md:flex items-center gap-[20px]">
            <div className="flex items-center gap-[8px]">
              <img src={giftGold} alt="" width={22} height={22} className="shrink-0" />
              <span className="font-semibold text-[18px] text-[#010817]">Christmas Sale</span>
            </div>
            <span className="inline-flex h-[32px] items-center justify-center rounded-full bg-[#f5bb1c]/20 px-[16px] text-[13px] font-medium text-[#936609]">
              🎁 Buy 1 Get 1 Free on All Plans
            </span>
          </div>

          <div className="flex items-center gap-[16px]">
            <button
              type="button"
              onClick={() => onNavigate('00-dashboard')}
              className="text-[14px] font-semibold text-[#010817] hover:text-[#1f4733] cursor-pointer"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative size-[40px] rounded-full bg-[#d5140f] hover:bg-[#b8110c] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              aria-label="Open Cart"
            >
              <img src={cartIcon} alt="Cart" width={18} height={18} />
              {totalItems > 0 && (
                <span className="absolute -right-[4px] -top-[4px] min-w-[20px] h-[20px] px-[5px] rounded-full bg-[#f5bb1c] text-[#010817] text-[11px] font-extrabold flex items-center justify-center shadow">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Festive Hero Section (Figma node 952:938 Hero) */}
      <section className="relative overflow-hidden bg-[#173d29] text-white">
        <img
          src={heroBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-85 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e2e1d]/90 via-[#15412b]/70 to-[#0e2e1d]/55 pointer-events-none" />

        <div className="relative mx-auto max-w-[1440px] px-[24px] lg:px-[72px] pt-[48px] pb-[48px] lg:pt-[64px] lg:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-[32px] items-end">
          <div className="lg:col-span-7 flex flex-col items-start gap-[20px] lg:pb-[64px]">
            <img
              src={doubleDecemberLogo}
              alt="Double December"
              className="h-auto w-[280px] sm:w-[380px] object-contain drop-shadow-lg"
            />
            <h1 className="text-[28px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.2] text-white max-w-[600px]">
              This Christmas, double your benefits with our exclusive X2 offer
            </h1>

            <div className="flex flex-wrap items-center gap-[18px] text-[14px] font-medium text-[#e6f4ea]">
              <span className="flex items-center gap-[6px]">
                <span className="size-[6px] rounded-full bg-[#95d700]" />
                Double Benefits
              </span>
              <span className="flex items-center gap-[6px]">
                <span className="size-[6px] rounded-full bg-[#95d700]" />
                Same Price
              </span>
              <span className="flex items-center gap-[6px]">
                <span className="size-[6px] rounded-full bg-[#95d700]" />
                Limited Time
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-[14px] pt-[6px]">
              <button
                type="button"
                onClick={() => scrollToId('dd-quote-request')}
                className="inline-flex items-center gap-[10px] rounded-[12px] bg-[#1b7a10] hover:bg-[#166b0d] px-[22px] py-[13px] text-[15px] font-semibold text-white shadow-md transition-colors cursor-pointer"
              >
                <img src={heroGiftBtn} alt="" width={18} height={18} />
                <span>Shop Plans & Get X2 Benefits</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToId('dd-gift-cards')}
                className="inline-flex items-center justify-center rounded-[12px] border border-white/40 bg-white/10 hover:bg-white/20 px-[22px] py-[13px] text-[15px] font-semibold text-white backdrop-blur-xs transition-colors cursor-pointer"
              >
                View All Products
              </button>
            </div>

            <p className="text-[13px] text-[#fef08a] font-medium">
              ✨ Offer valid until December 31st • No code needed
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <img
              src={heroSanta}
              alt="Santa pointing to Double December offer"
              className="w-[300px] sm:w-[380px] lg:w-[440px] h-auto object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* What's the Offer? Section (Figma node 952:975+) */}
      <section className="mx-auto w-full max-w-[1440px] px-[20px] lg:px-[72px] pt-[64px] pb-[72px]">
        <div className="text-center max-w-[680px] mx-auto">
          <h2 className="text-[36px] sm:text-[46px] font-bold text-[#010817] leading-tight">
            What’s the Offer?
          </h2>
          <p className="mt-[12px] text-[16px] sm:text-[18px] text-[#475467] leading-relaxed">
            It’s simple: Purchase any plan below and receive an identical plan absolutely FREE.
            Double your reach, double your impact, at no extra cost.
          </p>
        </div>

        {/* Happy customer peeking above the dark green example card */}
        <div className="relative mt-[24px]">
          <div className="flex justify-center -mb-[14px] relative z-10 pointer-events-none">
            <img
              src={offerWoman}
              alt="Happy customer celebrating Christmas offer"
              className="h-[160px] sm:h-[200px] w-auto object-contain"
            />
          </div>

          {/* Dark Forest Green Example Card */}
          <div className="relative overflow-hidden rounded-[24px] bg-[#1f4733] px-[24px] sm:px-[48px] py-[36px] text-white shadow-lg">
            <img
              src={christmasOrnament}
              alt=""
              className="hidden sm:block absolute right-[24px] -top-[6px] h-[110px] w-auto object-contain pointer-events-none"
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-[24px]">
              <div className="lg:max-w-[240px]">
                <h3 className="text-[22px] font-bold text-white">Here’s an Example</h3>
                <p className="mt-[4px] text-[14px] text-[#dce9df]">
                  See how the X2 offer works in practice
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-[16px] flex-1 justify-center">
                <div className="w-full sm:w-[220px] rounded-[14px] bg-white/10 border border-white/15 p-[18px] text-center">
                  <p className="text-[12px] text-[#dce9df]">You Purchase</p>
                  <p className="text-[22px] font-bold text-white mt-[4px]">1 Plan</p>
                  <p className="text-[12px] text-[#dce9df] mt-[4px]">Quote Request Starter Plan (₦3,000)</p>
                </div>

                <span className="text-[28px] font-bold text-[#c2f285]">+</span>

                <div className="w-full sm:w-[220px] rounded-[14px] bg-white/10 border border-[#c2f285]/40 p-[18px] text-center">
                  <p className="text-[12px] text-[#c2f285]">You Receive FREE</p>
                  <p className="text-[22px] font-bold text-white mt-[4px]">1 Plan</p>
                  <p className="text-[12px] text-[#dce9df] mt-[4px]">Matching plan at no extra cost</p>
                </div>
              </div>

              <div className="text-center lg:text-right shrink-0 lg:pr-[48px]">
                <p className="text-[15px] text-white/90">
                  Total Value: <span className="line-through font-semibold">₦6,000</span>
                </p>
                <p className="mt-[4px] text-[28px] font-bold text-[#c2f285]">You Pay: ₦3,000</p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 White Benefit Cards (Figma node 952:1035) */}
        <div className="mt-[40px] grid grid-cols-1 md:grid-cols-3 gap-[24px]">
          {[
            {
              icon: offerPayment,
              iconBg: 'bg-[#35bb25]',
              title: 'One Payment',
              desc: 'Pay for just one plan. No hidden fees, no extra charges. What you see is what you pay.',
            },
            {
              icon: offerBenefits,
              iconBg: 'bg-[#ad46ff]',
              title: 'Two Benefits',
              desc: 'Receive two identical plans instantly. Use them both at once or save one for later.',
            },
            {
              icon: offerImpact,
              iconBg: 'bg-[#f5bb1c]',
              title: 'Double Impact',
              desc: 'Maximize your visibility and reach with twice the exposure across the platform.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-[18px] border border-[#ebebeb] p-[24px] flex flex-col justify-between gap-[20px] shadow-xs"
            >
              <div className="flex items-center gap-[18px]">
                <div
                  className={`${card.iconBg} size-[56px] rounded-[14px] flex items-center justify-center shrink-0`}
                >
                  <img src={card.icon} alt="" width={28} height={28} />
                </div>
                <h4 className="font-semibold text-[22px] text-[#010817]">{card.title}</h4>
              </div>
              <p className="text-[16px] leading-[24px] text-[#344054]">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* To Get Started Red Festive Band (Figma node 952:1084) */}
      <section className="bg-[#d5140f] py-[56px] text-white">
        <div className="mx-auto max-w-[1440px] px-[24px] lg:px-[72px] flex flex-col items-center">
          <h2 className="text-[36px] sm:text-[48px] font-bold text-center leading-tight">
            To Get Started
          </h2>

          <div className="mt-[36px] grid grid-cols-1 md:grid-cols-3 gap-[24px] w-full">
            {[
              {
                num: '01',
                icon: step1Icon,
                title: 'Choose Your Plan',
                desc: 'Select any plan or service from our available products to match your business needs.',
              },
              {
                num: '02',
                icon: step2Icon,
                title: 'Get Your Free Match',
                desc: 'Automatically receive a second identical benefit at no extra cost with our X2 offer.',
              },
              {
                num: '03',
                icon: step3Icon,
                title: 'Double Your Impact',
                desc: 'Use both benefits to maximize your reach or gift one to a colleague or friend.',
              },
            ].map((s) => (
              <div
                key={s.num}
                className="rounded-[20px] bg-white/10 border border-white/20 backdrop-blur-xs p-[28px] flex flex-col gap-[14px]"
              >
                <div className="flex items-center justify-between">
                  <div className="size-[48px] rounded-[12px] bg-white/15 flex items-center justify-center">
                    <img src={s.icon} alt="" width={24} height={24} />
                  </div>
                  <span className="text-[28px] font-extrabold text-white/40">{s.num}</span>
                </div>
                <h3 className="text-[22px] font-bold text-white">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-white/90">{s.desc}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowTermsModal(true)}
            className="mt-[36px] h-[48px] px-[20px] rounded-[12px] border-[1.6px] border-white font-semibold text-[16px] text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            Terms & Conditions apply
          </button>
        </div>
      </section>

      {/* 4 Plan Category Sections (Quote Request, ClubConnect, Adverts, Featured Listing) */}
      {PLAN_SECTIONS.map((sec) => {
        const plans = DOUBLE_DECEMBER_PLANS.filter((p) => p.group === sec.group);
        return (
          <section
            key={sec.id}
            id={sec.id}
            className="border-t border-[#1f4733]/8 py-[56px] lg:py-[64px]"
          >
            <div className="mx-auto max-w-[1440px] px-[20px] lg:px-[72px]">
              <div className="flex items-center gap-[10px]">
                <img src={sparkleGold} alt="" width={20} height={20} />
                <span className="font-semibold text-[18px] sm:text-[20px] tracking-[0.7px] uppercase text-[#936609]">
                  {sec.eyebrow}
                </span>
                <img src={sparkleGold} alt="" width={20} height={20} />
              </div>

              <h2 className="mt-[8px] font-bold text-[36px] sm:text-[52px] leading-[1.12] text-[#12211a]">
                Choose Your Plan
              </h2>
              <p className="mt-[12px] text-[17px] sm:text-[19px] text-[#5c7066] max-w-[660px]">
                {sec.subtitle}
              </p>

              <div className="mt-[40px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`bg-white rounded-[18px] border ${
                      plan.popular
                        ? 'border-[#1b7a10] ring-2 ring-[#1b7a10]/15'
                        : 'border-[#dee7e0]'
                    } p-[24px] flex flex-col gap-[14px] shadow-xs`}
                  >
                    <div className="flex items-center justify-between gap-[8px]">
                      <span className="rounded-full bg-[#f5bb1c]/15 px-[12px] py-[4px] text-[11px] font-bold text-[#936609]">
                        X2 FREE
                      </span>
                      {plan.popular && (
                        <span className="rounded-full bg-[#1b7a10] px-[12px] py-[4px] text-[11px] font-bold text-white">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-[19px] font-bold text-[#12211a] leading-snug">
                        {plan.name}
                      </h3>
                      {plan.subtitle && (
                        <p className="text-[13px] text-[#5c7066] mt-[4px]">{plan.subtitle}</p>
                      )}
                    </div>

                    <div>
                      <p className="text-[30px] font-extrabold text-[#12211a]">
                        {formatNaira(plan.price)}
                        <span className="text-[14px] font-normal text-[#5c7066]">
                          {plan.duration}
                        </span>
                      </p>
                      <p className="text-[13px] font-semibold text-[#1b7a10] mt-[2px]">
                        <span className="line-through text-[#94a3b8] mr-[6px]">
                          {formatNaira(plan.value2x)}
                        </span>
                        Save {formatNaira(plan.price)} · 🎁 Get two for the price of one
                      </p>
                    </div>

                    <ul className="flex flex-col gap-[9px] text-[14px] text-[#344054] my-[4px]">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-[8px]">
                          <img
                            src={checkGreen}
                            alt=""
                            width={16}
                            height={16}
                            className="mt-[2px] shrink-0"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-[14px]">
                      <button
                        type="button"
                        onClick={() => addToCart(plan)}
                        className="w-full inline-flex items-center justify-center gap-[8px] rounded-[12px] bg-[#1b7a10] hover:bg-[#166b0d] py-[12px] px-[18px] text-[15px] font-semibold text-white transition-colors cursor-pointer"
                      >
                        <img src={cartWhite} alt="" width={18} height={18} />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-[44px] flex justify-center">
                <div className="inline-flex items-center justify-center rounded-full bg-[#f5bb1c]/10 border border-[#f5bb1c]/20 px-[24px] py-[10px]">
                  <p className="font-medium text-[15px] text-[#936609] text-center">
                    🎄 All plans include X2 benefits until December 31st
                  </p>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* GIFT CARDS Section (Figma node 952:1384) */}
      <section
        id="dd-gift-cards"
        className="border-t border-[#1f4733]/8 py-[64px]"
      >
        <div className="mx-auto max-w-[1440px] px-[20px] lg:px-[72px]">
          <div className="flex items-center gap-[10px]">
            <img src={sparkleGold} alt="" width={20} height={20} />
            <span className="font-semibold text-[18px] sm:text-[20px] tracking-[0.7px] uppercase text-[#936609]">
              GIFT CARDS
            </span>
            <img src={sparkleGold} alt="" width={20} height={20} />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[16px]">
            <div>
              <h2 className="mt-[8px] font-bold text-[36px] sm:text-[52px] leading-[1.12] text-[#12211a]">
                Gift cards
              </h2>
              <p className="mt-[12px] text-[17px] sm:text-[19px] text-[#5c7066]">
                Thoughtful to give. Flexible to spend. All in one place.
              </p>
            </div>
            <ActionButton variant="secondary" onClick={() => onNavigate('01-available')}>
              Explore all Gift Cards →
            </ActionButton>
          </div>

          <div className="mt-[40px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[24px]">
            {DENOMINATIONS.map((denom) => (
              <div
                key={denom.amount}
                className="bg-white rounded-[18px] border border-[#dee7e0] p-[20px] flex flex-col gap-[16px] shadow-xs"
              >
                <GiftCardVisual
                  amount={denom.amount}
                  theme={denom.theme}
                  artStyle={denom.artStyle}
                  colorVariant={denom.colorVariant}
                />
                <div className="flex items-center justify-between gap-[12px]">
                  <div>
                    <p className="text-[18px] font-bold text-[#12211a]">{denom.label}</p>
                    <p className="text-[13px] text-[#5c7066]">{denom.occasion}</p>
                  </div>
                  <ActionButton
                    variant="primary"
                    onClick={() => {
                      if (onSelectGiftCardDenom) onSelectGiftCardDenom(denom);
                      else onNavigate('02-buy');
                    }}
                    className="!px-[16px] !py-[8px] !text-[14px]"
                  >
                    Buy Gift Card
                  </ActionButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (Figma node 952:1101) */}
      <section id="dd-faq" className="py-[64px]">
        <div className="mx-auto max-w-[1440px] px-[20px] lg:px-[72px] flex flex-col lg:flex-row gap-[32px] lg:gap-[48px] items-stretch">
          <div className="bg-[#1f4733] rounded-[24px] p-[36px] lg:w-[420px] shrink-0 flex flex-col justify-between min-h-[300px] lg:min-h-[440px]">
            <h2 className="font-semibold text-[36px] sm:text-[44px] leading-[1.15] text-white">
              Frequently Asked Questions
            </h2>
            <p className="mt-[28px] text-[18px] leading-[26px] text-[#dce9df]">
              Got questions about our Christmas Campaign? Check out our FAQs for all the answers you
              need!
            </p>
          </div>

          <div className="flex-1 flex flex-col gap-[15px]">
            {DOUBLE_DECEMBER_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="bg-white border border-[#dee7e0] rounded-[16px] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full min-h-[84px] px-[24px] py-[22px] flex items-center justify-between gap-[16px] text-left cursor-pointer"
                  >
                    <span className="font-medium text-[18px] sm:text-[20px] text-[#0a1429]">
                      {faq.q}
                    </span>
                    <img
                      src={plusCircle}
                      alt=""
                      width={24}
                      height={24}
                      className={`shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-[24px] pb-[22px]">
                      <p className="text-[15px] leading-[24px] text-[#5c7066]">{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hurry Now!! Red Festive CTA Banner (Figma node 952:1415) */}
      <section className="relative overflow-hidden bg-[#d5140f] text-white">
        <img
          src={christmasOrnament}
          alt=""
          className="hidden md:block absolute left-[48px] -top-[8px] h-[130px] w-auto object-contain pointer-events-none"
        />
        <img
          src={christmasOrnament}
          alt=""
          className="hidden md:block absolute right-[64px] -top-[8px] h-[150px] w-auto object-contain pointer-events-none"
        />

        <div className="relative mx-auto max-w-[1440px] px-[24px] lg:px-[120px] py-[56px] lg:py-0 lg:min-h-[480px] grid grid-cols-1 lg:grid-cols-12 gap-[32px] items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-[20px]">
            <h2 className="font-bold text-[44px] sm:text-[60px] leading-[1.05] text-white">
              Hurry Now!!
            </h2>
            <p className="font-semibold text-[16px] sm:text-[18px] tracking-[0.45px] uppercase text-white">
              OFFER ENDS ON THE 31ST OF DECEMBER, 2026
            </p>
            <button
              type="button"
              onClick={() => scrollToId('dd-quote-request')}
              className="rounded-[12px] bg-[#1b7a10] hover:bg-[#166b0d] px-[24px] py-[15px] font-semibold text-[18px] text-white shadow-md transition-colors cursor-pointer"
            >
              Claim Your FREE Package
            </button>
          </div>

          <div className="lg:col-span-6 relative flex items-end justify-center pt-[12px]">
            <img
              src={ctaTree}
              alt="Christmas tree"
              className="h-[340px] sm:h-[440px] w-auto object-contain"
            />
            <img
              src={ctaGifts}
              alt="Christmas gifts"
              className="absolute bottom-0 w-[280px] sm:w-[380px] h-auto object-contain pointer-events-none"
            />
          </div>
        </div>
      </section>

      {/* Dark Forest Green Footer (Figma node 952:1435) */}
      <footer className="bg-[#1f4733] text-white pt-[44px] pb-[28px]">
        <div className="mx-auto max-w-[1440px] px-[24px] lg:px-[114px] flex flex-col items-center">
          <div className="flex flex-col items-center gap-[20px] max-w-[440px] text-center">
            <div className="flex items-center gap-[10px]">
              <img src={giftGold} alt="" width={24} height={24} />
              <span className="font-semibold text-[24px] text-white">Christmas Sale</span>
            </div>
            <p className="text-[15px] leading-[24px] text-white/90">
              Don’t miss out on our exclusive Buy One Get One Free offer. Double your benefits this
              holiday season!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-[24px] text-[14px] text-white/90">
              <button
                type="button"
                onClick={() => setShowTermsModal(true)}
                className="hover:underline cursor-pointer"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={() => onNavigate('23-cn-landing')}
                className="hover:underline cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onNavigate('23-cn-landing')}
                className="hover:underline cursor-pointer"
              >
                Contact Us
              </button>
              <button
                type="button"
                onClick={() => scrollToId('dd-faq')}
                className="hover:underline cursor-pointer"
              >
                FAQ
              </button>
            </div>
          </div>

          <div className="mt-[36px] pt-[24px] border-t border-[#f6f4ee]/15 w-full flex flex-col sm:flex-row items-center justify-between gap-[12px] text-[14px] text-white/90">
            <p>© 2026 All rights reserved</p>
            <div className="flex items-center gap-[8px]">
              <img src={footerCalendar} alt="" width={16} height={16} />
              <span>Offer valid until December 31st, 2026</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Terms Modal */}
      {showTermsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-[20px]">
          <div className="bg-white rounded-[16px] max-w-[480px] w-full p-[28px] shadow-2xl flex flex-col gap-[14px]">
            <div className="flex items-center justify-between">
              <h3 className="text-[20px] font-bold text-[#010817]">Double December Terms</h3>
              <button
                type="button"
                onClick={() => setShowTermsModal(false)}
                className="text-[14px] text-[#64748b] hover:text-[#010817] cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-[14px] leading-relaxed text-[#475467]">
              Buy any eligible Quote Request, ClubConnect, Adverts, or Featured Listing plan between
              December 1 and December 31, 2026 and receive an identical plan free. Eligible for
              Connect Nigeria Gift Card and Debit/Credit Card payments, for yourself or as a gift.
            </p>
            <ActionButton variant="primary" onClick={() => setShowTermsModal(false)}>
              Got it
            </ActionButton>
          </div>
        </div>
      )}

      {/* Slide-Over Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]">
          <div className="w-full max-w-[460px] bg-white h-full flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-[24px] py-[20px] border-b border-[#e5e7eb]">
              <div>
                <h3 className="text-[20px] font-bold text-[#010817]">Your X2 Cart</h3>
                <p className="text-[13px] text-[#1b7a10] font-medium">
                  Buy 1 Get 1 Free automatically applied
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="px-[10px] py-[6px] rounded-[8px] text-[14px] font-semibold text-[#475467] hover:bg-[#f4f4f4] cursor-pointer"
              >
                Close ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-[24px] flex flex-col gap-[20px]">
              {cart.length === 0 ? (
                <div className="py-[48px] text-center flex flex-col items-center gap-[12px]">
                  <p className="text-[16px] font-semibold text-[#010817]">Your cart is empty</p>
                  <p className="text-[14px] text-[#64748b]">
                    Add any Quote Request, ClubConnect, Adverts, or Featured Listing plan to claim
                    X2 benefits.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex flex-col gap-[12px]">
                    {cart.map((entry) => (
                      <div
                        key={entry.plan.id}
                        className="rounded-[12px] border border-[#e5e7eb] p-[14px] flex items-center justify-between gap-[12px]"
                      >
                        <div className="min-w-0">
                          <p className="text-[12px] font-semibold text-[#1b7a10]">
                            {entry.plan.group} · X2 FREE
                          </p>
                          <p className="text-[14px] font-bold text-[#010817] truncate">
                            {entry.plan.name}
                          </p>
                          <p className="text-[13px] text-[#64748b]">
                            {formatNaira(entry.plan.price)} each
                          </p>
                        </div>
                        <div className="flex items-center gap-[8px] shrink-0">
                          <button
                            type="button"
                            onClick={() => updateQty(entry.plan.id, -1)}
                            className="size-[28px] rounded-[6px] border border-[#d0d5dd] font-bold cursor-pointer hover:bg-[#f4f4f4]"
                          >
                            −
                          </button>
                          <span className="w-[20px] text-center text-[14px] font-semibold">
                            {entry.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(entry.plan.id, 1)}
                            className="size-[28px] rounded-[6px] border border-[#d0d5dd] font-bold cursor-pointer hover:bg-[#f4f4f4]"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* For myself vs For another user */}
                  <div className="flex flex-col gap-[10px] pt-[8px] border-t border-[#e5e7eb]">
                    <p className="text-[14px] font-semibold text-[#010817]">
                      Who is this order for?
                    </p>
                    <div className="grid grid-cols-2 gap-[8px]">
                      <button
                        type="button"
                        onClick={() => {
                          setPurchasedFor('self');
                          setEmailError(null);
                        }}
                        className={`p-[12px] rounded-[10px] border text-left text-[13px] font-semibold cursor-pointer ${
                          purchasedFor === 'self'
                            ? 'bg-[#d7f1d3] border-[#1b7a10] text-[#010817]'
                            : 'bg-[#f4f4f4] border-transparent text-[#344054]'
                        }`}
                      >
                        {purchasedFor === 'self' ? '● For myself' : '○ For myself'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPurchasedFor('other');
                          setEmailError(null);
                        }}
                        className={`p-[12px] rounded-[10px] border text-left text-[13px] font-semibold cursor-pointer ${
                          purchasedFor === 'other'
                            ? 'bg-[#d7f1d3] border-[#1b7a10] text-[#010817]'
                            : 'bg-[#f4f4f4] border-transparent text-[#344054]'
                        }`}
                      >
                        {purchasedFor === 'other' ? '● For another user' : '○ For another user'}
                      </button>
                    </div>

                    {purchasedFor === 'other' && (
                      <div className="flex flex-col gap-[10px] bg-[#f8fafc] border border-[#e5e7eb] rounded-[10px] p-[12px]">
                        <input
                          type="email"
                          value={recipientEmail}
                          onChange={(e) => {
                            setRecipientEmail(e.target.value);
                            if (emailError) setEmailError(null);
                          }}
                          placeholder="Recipient email (optional)"
                          className="bg-white border border-[#d0d5dd] rounded-[8px] px-[12px] py-[8px] text-[13px] outline-none"
                        />
                        {emailError && (
                          <span className="text-[12px] text-[#bf5933]">{emailError}</span>
                        )}
                        <input
                          type="text"
                          value={giftNote}
                          onChange={(e) => setGiftNote(e.target.value)}
                          placeholder="Personal note (optional)"
                          className="bg-white border border-[#d0d5dd] rounded-[8px] px-[12px] py-[8px] text-[13px] outline-none"
                        />
                        <p className="text-[12px] text-[#64748b]">
                          Leave email blank to get a shareable link & redemption code after payment.
                        </p>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#e5e7eb] p-[24px] flex flex-col gap-[12px] bg-[#fafafa]">
                <div className="flex justify-between text-[13px] text-[#64748b]">
                  <span>Total X2 Value</span>
                  <span className="line-through">{formatNaira(totalValue2x)}</span>
                </div>
                <div className="flex justify-between text-[18px] font-bold text-[#010817]">
                  <span>You Pay</span>
                  <span>{formatNaira(totalPayable)}</span>
                </div>
                <ActionButton variant="primary" onClick={handleCheckoutCart} className="w-full">
                  Checkout with Gift Card or Card
                </ActionButton>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
