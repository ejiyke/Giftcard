import { useState } from 'react';
import cnLogoHeader from '../assets/landing/cn-logo-header.png';
import { ActionButton } from '../components/Buttons';
import {
  DOUBLE_DECEMBER_FAQS,
  DOUBLE_DECEMBER_PLANS,
  type DoubleDecemberPlan,
} from '../data/doubleDecember';
import { formatNaira } from '../data/giftCards';
import type {
  CheckoutOrder,
  PurchaseRecipientType,
  ScreenId,
} from '../types/giftCard';

interface DoubleDecemberScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onStartCheckout: (order: CheckoutOrder) => void;
}

interface CartEntry {
  plan: DoubleDecemberPlan;
  qty: number;
}

export function DoubleDecemberScreen({
  onNavigate,
  onStartCheckout,
}: DoubleDecemberScreenProps) {
  const [activeGroup, setActiveGroup] = useState<'All' | 'ClubConnect' | 'Adverts' | 'Featured Listing'>('All');
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [purchasedFor, setPurchasedFor] = useState<PurchaseRecipientType>('self');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
        ? `Double December 2X — ${cart[0].plan.name}${cart[0].qty > 1 ? ` ×${cart[0].qty}` : ''}`
        : `Double December 2X Bundle (${totalItems} plans)`;

    onStartCheckout({
      title: summaryTitle,
      category: 'Double December 2X',
      orderId: `DD2X-${Math.floor(10000 + Math.random() * 90000)}`,
      vendor: 'Connect Nigeria Christmas Sale',
      total: totalPayable,
      purchasedFor,
      recipientEmail: purchasedFor === 'other' && trimmedEmail ? trimmedEmail : undefined,
      giftNote: purchasedFor === 'other' && giftNote.trim() ? giftNote.trim() : undefined,
    });
  };

  const groups: ('ClubConnect' | 'Adverts' | 'Featured Listing')[] =
    activeGroup === 'All' ? ['ClubConnect', 'Adverts', 'Featured Listing'] : [activeGroup];

  return (
    <div className="min-h-screen bg-[#f6f7f9] text-[#0f172a] font-archivo flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#e5e7eb]">
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-[20px]">
          <div className="flex items-center gap-[16px]">
            <button
              type="button"
              onClick={() => onNavigate('23-cn-landing')}
              className="h-[36px] w-[132px] cursor-pointer"
              aria-label="Connect Nigeria Home"
            >
              <img src={cnLogoHeader} alt="Connect Nigeria" className="h-full w-full object-contain" />
            </button>
            <span className="hidden md:inline-flex items-center gap-[6px] rounded-full bg-[#fef3c7] px-[12px] py-[4px] text-[12px] font-bold text-[#92400e]">
              Christmas Sale · Buy 1 Get 1 Free on All Plans
            </span>
          </div>

          <div className="flex items-center gap-[12px]">
            <button
              type="button"
              onClick={() => onNavigate('00-dashboard')}
              className="hidden sm:inline-flex items-center px-[14px] py-[8px] rounded-[8px] border border-[#d0d5dd] bg-white text-[14px] font-semibold text-[#0f172a] hover:bg-[#f8fafc] cursor-pointer"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => onNavigate('01-available')}
              className="hidden sm:inline-flex items-center px-[14px] py-[8px] rounded-[8px] bg-[#eef8ec] text-[14px] font-semibold text-[#1b7a10] hover:bg-[#ddf2da] cursor-pointer"
            >
              Gift Cards
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-[8px] px-[16px] py-[9px] rounded-[10px] bg-[#1b7a10] text-white text-[14px] font-semibold hover:bg-[#166b0d] cursor-pointer transition-colors"
            >
              <span>Cart</span>
              <span className="rounded-full bg-white text-[#1b7a10] px-[7px] py-[1px] text-[12px] font-bold">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Festive 2X Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#064e23] via-[#0a6d2e] to-[#022c22] text-white py-[56px] lg:py-[72px]">
        <div className="pointer-events-none absolute -right-[80px] -top-[80px] size-[320px] rounded-full bg-[#95d700]/15 blur-[60px]" />
        <div className="pointer-events-none absolute -left-[80px] -bottom-[80px] size-[280px] rounded-full bg-[#facc15]/15 blur-[60px]" />

        <div className="relative mx-auto max-w-[1200px] px-[24px] text-center flex flex-col items-center gap-[20px]">
          <span className="inline-flex items-center gap-[8px] rounded-full bg-white/15 border border-white/20 px-[16px] py-[6px] text-[13px] font-semibold text-[#fef08a]">
            DOUBLE DECEMBER · 2X CHRISTMAS SALE
          </span>
          <h1 className="text-[36px] sm:text-[48px] lg:text-[56px] font-extrabold leading-[1.1] max-w-[820px]">
            This Christmas, double your benefits with our exclusive 2X offer
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-[12px] text-[14px] font-semibold">
            <span className="rounded-full bg-white/15 px-[14px] py-[6px]">Double Benefits</span>
            <span className="rounded-full bg-white/15 px-[14px] py-[6px]">Same Price</span>
            <span className="rounded-full bg-white/15 px-[14px] py-[6px]">Limited Time</span>
            <span className="rounded-full bg-[#95d700] text-[#0f172a] px-[14px] py-[6px]">
              Pay with Gift Card or Card
            </span>
          </div>
          <p className="text-[14px] text-white/80">
            Offer valid until December 31st • No code needed • Use it yourself or gift to another user
          </p>
        </div>
      </section>

      {/* What's the Offer & 3 Steps */}
      <section className="mx-auto w-full max-w-[1280px] px-[24px] py-[44px] flex flex-col gap-[32px]">
        <div className="bg-white rounded-[20px] border border-[#e5e7eb] p-[28px] lg:p-[36px] grid grid-cols-1 lg:grid-cols-2 gap-[28px] items-center">
          <div className="flex flex-col gap-[12px]">
            <h2 className="text-[28px] font-bold text-[#010817]">What’s the Offer?</h2>
            <p className="text-[15px] text-[#475467] leading-relaxed">
              It’s simple: Purchase any plan below and receive an identical plan absolutely FREE.
              Double your reach, double your impact, at no extra cost — and pay with any Connect
              Nigeria Gift Card or Debit Card.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px] pt-[8px]">
              {[
                { title: 'One Payment', desc: 'Pay for just one plan. No hidden fees.' },
                { title: 'Two Benefits', desc: 'Receive two identical plans instantly.' },
                { title: 'Double Impact', desc: 'Use both yourself or gift one.' },
              ].map((b) => (
                <div key={b.title} className="rounded-[12px] bg-[#f4f7f1] p-[14px]">
                  <p className="font-bold text-[14px] text-[#010817]">{b.title}</p>
                  <p className="text-[12px] text-[#475467] mt-[4px]">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[16px] bg-[#064e23] text-white p-[24px] flex flex-col gap-[14px]">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-[#bef264]">
              Here’s an Example
            </p>
            <div className="grid grid-cols-2 gap-[12px]">
              <div className="rounded-[12px] bg-white/10 p-[14px]">
                <p className="text-[12px] text-white/75">You Purchase</p>
                <p className="text-[18px] font-bold mt-[2px]">1 Plan</p>
                <p className="text-[12px] text-white/75 mt-[4px]">Regular price</p>
              </div>
              <div className="rounded-[12px] bg-[#95d700]/20 border border-[#95d700]/40 p-[14px]">
                <p className="text-[12px] text-[#bef264]">You Receive FREE</p>
                <p className="text-[18px] font-bold mt-[2px]">+1 Matching Plan</p>
                <p className="text-[12px] text-[#bef264] mt-[4px]">₦0 extra cost</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-[8px] border-t border-white/15">
              <div>
                <p className="text-[12px] text-white/75">Total Value</p>
                <p className="text-[20px] font-bold line-through text-white/70">₦6,000</p>
              </div>
              <div className="text-right">
                <p className="text-[12px] text-[#bef264]">You Pay</p>
                <p className="text-[26px] font-extrabold text-[#95d700]">₦3,000</p>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-[16px]">
          <div>
            <h2 className="text-[26px] font-bold text-[#010817]">Choose Your 2X Plan</h2>
            <p className="text-[14px] text-[#64748b] mt-[2px]">
              Add one or more plans to your cart, then pay for yourself or gift to another user.
            </p>
          </div>
          <div className="flex flex-wrap gap-[8px]">
            {(['All', 'ClubConnect', 'Adverts', 'Featured Listing'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setActiveGroup(g)}
                className={`px-[16px] py-[9px] rounded-[10px] text-[14px] font-semibold cursor-pointer transition-colors ${
                  activeGroup === g
                    ? 'bg-[#010817] text-white'
                    : 'bg-white border border-[#d0d5dd] text-[#344054] hover:bg-[#f8fafc]'
                }`}
              >
                {g === 'All' ? 'All Plans (15)' : g}
              </button>
            ))}
          </div>
        </div>

        {/* Plan Groups */}
        {groups.map((group) => {
          const plans = DOUBLE_DECEMBER_PLANS.filter((p) => p.group === group);
          return (
            <div key={group} className="flex flex-col gap-[18px]">
              <div className="flex items-center gap-[10px]">
                <h3 className="text-[22px] font-bold text-[#010817]">{group}</h3>
                <span className="rounded-full bg-[#eef8ec] px-[10px] py-[2px] text-[12px] font-bold text-[#1b7a10]">
                  2X FREE Included
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`bg-white rounded-[16px] border ${
                      plan.popular ? 'border-[#1b7a10] ring-1 ring-[#1b7a10]/20' : 'border-[#e5e7eb]'
                    } p-[24px] flex flex-col gap-[14px] shadow-xs`}
                  >
                    <div className="flex items-center justify-between gap-[8px]">
                      <span className="rounded-full bg-[#fef3c7] px-[10px] py-[3px] text-[11px] font-bold text-[#92400e]">
                        2X FREE
                      </span>
                      {plan.popular && (
                        <span className="rounded-full bg-[#1b7a10] px-[10px] py-[3px] text-[11px] font-bold text-white">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <div>
                      <h4 className="text-[18px] font-bold text-[#010817] leading-snug">
                        {plan.name}
                      </h4>
                      {plan.subtitle && (
                        <p className="text-[13px] text-[#64748b] mt-[4px]">{plan.subtitle}</p>
                      )}
                    </div>

                    <div>
                      <p className="text-[28px] font-extrabold text-[#010817]">
                        {formatNaira(plan.price)}
                        <span className="text-[14px] font-normal text-[#64748b]">
                          {plan.duration}
                        </span>
                      </p>
                      <p className="text-[13px] text-[#1b7a10] font-semibold mt-[2px]">
                        <span className="line-through text-[#94a3b8] mr-[6px]">
                          {formatNaira(plan.value2x)}
                        </span>
                        Save {formatNaira(plan.price)} · Get two for the price of one
                      </p>
                    </div>

                    <ul className="flex flex-col gap-[8px] text-[13px] text-[#475467] my-[4px]">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-[8px]">
                          <span className="text-[#1b7a10] font-bold shrink-0">✓</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-[12px]">
                      <ActionButton
                        variant="primary"
                        onClick={() => addToCart(plan)}
                        className="w-full"
                      >
                        Add to Cart
                      </ActionButton>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* FAQ Accordion */}
        <section className="mt-[16px] bg-white rounded-[20px] border border-[#e5e7eb] p-[28px] lg:p-[36px] flex flex-col gap-[16px]">
          <h2 className="text-[24px] font-bold text-[#010817]">Frequently Asked Questions</h2>
          <div className="divide-y divide-[#ebebeb]">
            {DOUBLE_DECEMBER_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-[14px]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-[16px] text-left cursor-pointer"
                  >
                    <span className="text-[16px] font-semibold text-[#010817]">{faq.q}</span>
                    <span className="text-[20px] font-bold text-[#1b7a10] shrink-0">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-[8px] text-[14px] leading-relaxed text-[#475467]">{faq.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </section>

      {/* Slide-Over Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]">
          <div className="w-full max-w-[460px] bg-white h-full flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-[24px] py-[20px] border-b border-[#e5e7eb]">
              <div>
                <h3 className="text-[20px] font-bold text-[#010817]">Your 2X Cart</h3>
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
                    Add any ClubConnect, Adverts, or Featured Listing plan to claim 2X benefits.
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
                            {entry.plan.group} · 2X FREE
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
                  <span>Total 2X Value</span>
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
