import { useState } from 'react';
import benefitLearn from '../assets/club-connect/benefit-learn.svg';
import benefitNetwork from '../assets/club-connect/benefit-network.svg';
import benefitOpportunities from '../assets/club-connect/benefit-opportunities.svg';
import benefitSave from '../assets/club-connect/benefit-save.svg';
import bentoDirectory from '../assets/club-connect/bento-directory.svg';
import bentoDiscounts from '../assets/club-connect/bento-discounts.svg';
import bentoMobile from '../assets/club-connect/bento-mobile.svg';
import bentoNetwork from '../assets/club-connect/bento-network.svg';
import bentoUniversity from '../assets/club-connect/bento-university.svg';
import clubConnectLogo from '../assets/club-connect/clubconnect-logo.png';
import ctaArrow from '../assets/club-connect/cta-arrow.svg';
import ctaBgLeft from '../assets/club-connect/cta-bg-left.png';
import ctaBgRight from '../assets/club-connect/cta-bg-right.png';
import heroPhoto from '../assets/club-connect/hero-photo.png';
import planCheckDark from '../assets/club-connect/plan-check-dark.svg';
import planCheck from '../assets/club-connect/plan-check.svg';
import planTransfer from '../assets/club-connect/plan-transfer.svg';
import socialFb from '../assets/club-connect/social-fb.svg';
import socialIg from '../assets/club-connect/social-ig.svg';
import socialLi from '../assets/club-connect/social-li.svg';
import socialX from '../assets/club-connect/social-x.svg';
import chevronDownLg from '../assets/landing/chevron-down-lg.svg';
import userIcon from '../assets/landing/user-icon.svg';
import { PaymentBreakdownModal } from '../components/PaymentBreakdownModal';
import { formatNaira } from '../data/giftCards';
import type {
  GiftCardItem,
  PurchaseRecipientType,
  ScreenId,
} from '../types/giftCard';

interface ClubConnectScreenProps {
  activeCards: GiftCardItem[];
  usedCards: GiftCardItem[];
  onConfirmServicePayment: (code: string, deductionAmount: number, serviceTitle?: string) => void;
  onRecordFailedRedemption: () => void;
  onNavigate: (screen: ScreenId) => void;
}

interface ClubPlan {
  id: string;
  name: string;
  price: number;
  suffix: string;
  featured?: boolean;
  features: string[];
}

const CLUB_PLANS: ClubPlan[] = [
  {
    id: 'cc-quarterly',
    name: 'Single User Quarterly membership plan',
    price: 30000,
    suffix: '/quarter',
    features: [
      'Discount on services and products from members',
      'Attend one quarterly Business mixer event for FREE',
      '30% off advertising services on Connect Nigeria',
      'Free featured listing for 1 month',
      'One free featured article for the brand',
      '30% discount to attend the mixer for invitees',
    ],
  },
  {
    id: 'cc-yearly',
    name: 'Single user Yearly membership plan',
    price: 60000,
    suffix: '/year',
    featured: true,
    features: [
      'Access to database of CC members for 12 months',
      'Discount on services and products from members',
      'Attend Monthly Business Mixer events for FREE',
      '30% off advertising services on Connect Nigeria',
      'Free featured listing for 3 months',
      'One free featured article for the brand',
      'One mentoring session Yearly',
      'Meet the boss session for CEO',
      '30% discount to attend the mixer for your invitees',
    ],
  },
  {
    id: 'cc-corporate',
    name: 'Corporate Access Yearly Membership Plan',
    price: 120000,
    suffix: '/year',
    features: [
      'Attend the Business mixer events with up to two invitees for free',
      '30% discount to attend the mixer for your other invitees',
      'Get discounts from other members for the validity of your package',
      'Access to database of CC members for package duration',
      'Multiple user access for CEO and 2 staff',
      'Free mentoring/ Learning session Yearly',
      '30% off advertising services on CN',
      'Free featured listing for 3 months',
      'One free featured article for the brand',
      'One social media feature on the brand quarterly',
      'Free Banner AD of Brand on CN Platform',
      'Meet the boss session for CEO',
    ],
  },
];

const TESTIMONIALS = [
  {
    initial: 'A',
    name: 'Adebayo Johnson',
    role: 'Tech Entrepreneur',
    company: 'TechInnovate Ltd',
    quote:
      '"ClubConnect has saved my business over ₦400,000 in the past 6 months through discounts alone, paying for the membership many times over."',
  },
  {
    initial: 'C',
    name: 'Chioma Okonkwo',
    role: 'Founder',
    company: 'Lagos Spiceworks',
    quote:
      '"The networking opportunities are incredible. I’ve closed 3 major deals with connections I made through the platform."',
  },
  {
    initial: 'I',
    name: 'Ibrahim Musa',
    role: 'Managing Director',
    company: 'Northern Logistics',
    quote:
      '"CC University courses helped me scale my business from 5 to 25 employees. The quality of content is world-class."',
  },
];

const CLUB_FAQS = [
  {
    q: 'What is Club Connect?',
    a: 'Club Connect is a business networking platform where professionals and entrepreneurs connect, share opportunities, and grow their businesses.',
  },
  {
    q: 'Who can join Club Connect?',
    a: 'Business owners, entrepreneurs, professionals, and organizations registered on Connect Nigeria can join.',
  },
  {
    q: 'How do I join Club Connect?',
    a: 'Select a membership plan, complete payment, and register your account.',
  },
  {
    q: 'Can I add multiple businesses?',
    a: 'Yes, you can add and manage multiple businesses under one account.',
  },
  {
    q: 'What can I do on Club Connect?',
    a: 'You can share offers, connect with members, participate in discussions, attend events, and send messages.',
  },
  {
    q: 'How do I promote my business?',
    a: 'Create an offer showcasing your products or services for other members to discover.',
  },
  {
    q: 'Can I contact other members?',
    a: 'Yes, you can send connection requests and direct messages to other members.',
  },
  {
    q: 'How do I find members in my industry?',
    a: 'Use the Network section to search and filter members by industry and location.',
  },
  {
    q: 'What is the Forum?',
    a: 'The Forum allows members to ask questions, share ideas, and participate in discussions.',
  },
  {
    q: 'Can I comment on forum posts?',
    a: 'Yes, you can like, comment on, and share discussions.',
  },
  {
    q: 'Can I attend events through Club Connect?',
    a: 'Yes, you can discover upcoming events, view details, and register.',
  },
  {
    q: 'Are Club Connect events free?',
    a: 'Some events may be free, while others require payment to register.',
  },
  {
    q: 'Will I receive notifications?',
    a: "Yes, you'll receive updates about offers, connections, forum replies, and events.",
  },
  {
    q: 'Can I edit my profile?',
    a: 'Yes, you can update your profile photo, bio, personal information, and business details.',
  },
  {
    q: 'Are all features available on every membership plan?',
    a: 'No, access to certain benefits depends on your membership plan.',
  },
];

export function ClubConnectScreen({
  activeCards,
  usedCards,
  onConfirmServicePayment,
  onRecordFailedRedemption,
  onNavigate,
}: ClubConnectScreenProps) {
  const activeGiftCardCount = activeCards.length;
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [purchasedFor, setPurchasedFor] = useState<PurchaseRecipientType>('self');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [selectedBreakdownPlan, setSelectedBreakdownPlan] = useState<ClubPlan | null>(null);
  const [transferPlan, setTransferPlan] = useState<ClubPlan | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCheckoutPlan = (plan: ClubPlan) => {
    setSelectedBreakdownPlan(plan);
  };

  return (
    <div className="min-h-screen bg-white text-[#1f2937] font-archivo flex flex-col">
      {/* Header (Figma node 954:1489 / 954:2164) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#e5e7eb]/70">
        <div className="mx-auto flex h-[74px] max-w-[1400px] items-center justify-between px-[20px]">
          <button
            type="button"
            onClick={() => onNavigate('23-cn-landing')}
            className="h-[41px] w-[200px] sm:w-[240px] cursor-pointer shrink-0"
            aria-label="ClubConnect Home"
          >
            <img
              src={clubConnectLogo}
              alt="ClubConnect"
              className="h-full w-full object-contain object-left"
            />
          </button>

          <nav className="hidden lg:flex items-center gap-[28px] text-[15px] font-medium text-[#0f1729]">
            <button
              type="button"
              onClick={() => onNavigate('23-cn-landing')}
              className="hover:text-[#5fa619] transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollTo('cc-benefits')}
              className="hover:text-[#5fa619] transition-colors cursor-pointer"
            >
              Benefits
            </button>
            <button
              type="button"
              onClick={() => scrollTo('cc-features')}
              className="hover:text-[#5fa619] transition-colors cursor-pointer"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => scrollTo('cc-pricing')}
              className="hover:text-[#5fa619] transition-colors cursor-pointer"
            >
              Pricing
            </button>
            <button
              type="button"
              onClick={() => scrollTo('cc-faq')}
              className="hover:text-[#5fa619] transition-colors cursor-pointer"
            >
              FAQs
            </button>
            <button
              type="button"
              onClick={() => onNavigate('01-available')}
              className="text-[#2F7D1A] font-semibold hover:underline cursor-pointer"
            >
              Gift Cards
            </button>
            <button
              type="button"
              onClick={() => scrollTo('cc-footer')}
              className="hover:text-[#5fa619] transition-colors cursor-pointer"
            >
              Contact
            </button>
          </nav>

          <div className="relative">
            <button
              type="button"
              onClick={() => setUserMenuOpen((v) => !v)}
              className="flex items-center gap-[8px] p-[4px] rounded-[6px] hover:bg-[#f4f7f1] transition-colors cursor-pointer"
              aria-label="Account menu"
            >
              <span className="size-[40px] rounded-full bg-[#22c55e] flex items-center justify-center shrink-0">
                <img src={userIcon} alt="" width={14} height={14} />
              </span>
              <img src={chevronDownLg} alt="" width={20} height={20} />
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 top-[52px] z-50 w-[220px] rounded-[12px] border border-[#e5e7eb] bg-white p-[8px] shadow-xl flex flex-col gap-[2px]">
                <button
                  type="button"
                  onClick={() => {
                    setUserMenuOpen(false);
                    onNavigate('00-dashboard');
                  }}
                  className="rounded-[8px] px-[12px] py-[9px] text-left text-[14px] font-medium text-[#0f1729] hover:bg-[#f4f7f1] cursor-pointer"
                >
                  User Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUserMenuOpen(false);
                    onNavigate('01-available');
                  }}
                  className="flex items-center justify-between rounded-[8px] px-[12px] py-[9px] text-left text-[14px] font-semibold text-[#00882a] hover:bg-[#f2fce2] cursor-pointer"
                >
                  <span>Gift Cards</span>
                  {activeGiftCardCount > 0 && (
                    <span className="rounded-full bg-[#d7f1d3] px-[8px] py-[1px] text-[11px] font-bold text-[#1b7a10]">
                      {activeGiftCardCount} active
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUserMenuOpen(false);
                    onNavigate('25-double-december');
                  }}
                  className="rounded-[8px] px-[12px] py-[9px] text-left text-[14px] font-medium text-[#0f1729] hover:bg-[#f4f7f1] cursor-pointer"
                >
                  Double December 2X
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section (Figma node 954:1490) */}
      <section className="relative min-h-[580px] lg:min-h-[640px] flex items-end py-[64px] overflow-hidden bg-[#0f172a]">
        <img
          src={heroPhoto}
          alt="ClubConnect Networking Event"
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/25 pointer-events-none" />

        <div className="relative mx-auto w-full max-w-[1400px] px-[20px]">
          <div className="max-w-[656px] flex flex-col items-start">
            <h1 className="font-semibold text-[36px] sm:text-[44px] lg:text-[48px] leading-[1.16] text-white">
              Grow Your Business With Exclusive Discounts, Networking &amp; Learning Resources
            </h1>
            <p className="mt-[22px] font-medium text-[17px] sm:text-[18px] leading-[27px] text-white/90">
              Access exclusive discounts, connect with verified business owners, and learn from
              industry experts.
            </p>
            <div className="mt-[32px] flex flex-wrap items-center gap-[16px]">
              <button
                type="button"
                onClick={() => scrollTo('cc-pricing')}
                className="bg-[#95d700] hover:bg-[#86c200] h-[54px] px-[32px] rounded-[8px] font-semibold text-[18px] text-black shadow-lg transition-colors cursor-pointer"
              >
                Subscribe Now
              </button>
              <button
                type="button"
                onClick={() => onNavigate('26-deals-directory')}
                className="backdrop-blur-[4px] bg-white/10 hover:bg-white/20 border-[1.6px] border-white h-[54px] px-[32px] rounded-[8px] font-semibold text-[18px] text-white transition-colors cursor-pointer"
              >
                Explore Offers
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* What is Club Connect? (Figma node 954:1510) */}
      <section id="cc-benefits" className="bg-white py-[64px]">
        <div className="mx-auto max-w-[1400px] px-[20px]">
          <div className="text-center max-w-[743px] mx-auto">
            <h2 className="font-bold text-[30px] leading-[42px] text-[#7bc919]">
              What is Club Connect?
            </h2>
            <p className="mt-[14px] text-[17px] sm:text-[18px] leading-[27px] text-[#1f2937]">
              ClubConnect is Nigeria’s premier business membership platform offering exclusive
              benefits to help your business thrive.
            </p>
          </div>

          <div className="mt-[40px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
            {[
              {
                icon: benefitSave,
                title: 'Save Money',
                desc: 'Reduce operating costs through exclusive member discounts.',
              },
              {
                icon: benefitOpportunities,
                title: 'Get More Opportunities',
                desc: 'Promote your business and generate leads.',
              },
              {
                icon: benefitNetwork,
                title: 'Grow Your Network',
                desc: 'Meet business owners, investors and partners.',
              },
              {
                icon: benefitLearn,
                title: 'Learn Faster',
                desc: 'Access courses, training and expert resources.',
              },
            ].map((b) => (
              <div
                key={b.title}
                className="border border-[#95d700]/50 rounded-[16px] p-[24px] flex flex-col items-center text-center gap-[10px] bg-white"
              >
                <div className="size-[80px] rounded-full bg-[#95d700]/30 flex items-center justify-center shrink-0">
                  <img src={b.icon} alt="" width={28} height={28} />
                </div>
                <h3 className="font-semibold text-[21px] text-[#0a1429] mt-[4px]">{b.title}</h3>
                <p className="text-[15px] leading-[24px] text-[#4b5563]">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Started in 4 Simple Steps (Figma node 954:1559) */}
      <section className="bg-[#f8fafc] py-[60px]">
        <div className="mx-auto max-w-[1400px] px-[20px]">
          <h2 className="font-bold text-[30px] leading-[42px] text-[#7bc919] text-center">
            Get Started in 4 Simple Steps
          </h2>

          <div className="relative mt-[40px] mx-auto max-w-[1024px] grid grid-cols-2 lg:grid-cols-4 gap-[24px]">
            <div className="hidden lg:block absolute left-[12%] right-[12%] top-[28px] h-[4px] bg-[#95d700]/50 z-0" />
            {[
              { num: '1', title: 'Subscribe', desc: 'Join ClubConnect' },
              { num: '2', title: 'Discover', desc: 'Find exclusive offers' },
              { num: '3', title: 'Connect', desc: 'Network with peers' },
              { num: '4', title: 'Learn', desc: 'Grow your skills' },
            ].map((step) => (
              <div
                key={step.num}
                className="relative z-10 flex flex-col items-center text-center gap-[8px]"
              >
                <div className="size-[56px] rounded-full bg-[#7ed321] text-white font-bold text-[20px] flex items-center justify-center shadow-sm">
                  {step.num}
                </div>
                <h3 className="font-semibold text-[18px] text-[#0a1429] mt-[4px]">{step.title}</h3>
                <p className="text-[14px] text-[#4b5563]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built for Nigerian Business Growth (Figma node 954:1608) */}
      <section
        id="cc-features"
        className="bg-gradient-to-b from-[#7ed321] to-[#5fa619] py-[76px]"
      >
        <div className="mx-auto max-w-[1400px] px-[20px]">
          <h2 className="font-bold text-[34px] sm:text-[42px] leading-tight text-[#1f2937] text-center">
            Built for Nigerian Business Growth
          </h2>

          <div className="mt-[40px] grid grid-cols-1 lg:grid-cols-3 gap-[16px]">
            {/* Tall Orange Left Bento Card */}
            <div className="lg:row-span-2 bg-[#ff6b00] rounded-[16px] p-[28px] flex flex-col justify-center gap-[14px] min-h-[300px]">
              <img src={bentoUniversity} alt="" width={48} height={48} />
              <h3 className="font-bold text-[24px] text-[#0f172a]/90 mt-[4px]">CC University</h3>
              <p className="text-[17px] leading-[27px] text-[#0f172a]/90">
                Access premium business courses, workshops, and training programs designed
                specifically for Nigerian entrepreneurs. Learn from industry experts and grow your
                skills.
              </p>
            </div>

            {/* 4 Mint Right Bento Cards */}
            {[
              {
                icon: bentoDiscounts,
                title: 'Discounts & Offers',
                desc: 'Save thousands on services you already use',
              },
              {
                icon: bentoDirectory,
                title: 'Business Directory',
                desc: 'Access and found by potential clients',
              },
              {
                icon: bentoNetwork,
                title: 'Network Cloud',
                desc: 'Connect with other business owners',
              },
              {
                icon: bentoMobile,
                title: 'Mobile Access',
                desc: 'Manage everything from your phone',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[#d7f3df] rounded-[16px] p-[28px] flex flex-col justify-center gap-[12px] min-h-[180px]"
              >
                <img src={item.icon} alt="" width={36} height={36} />
                <h3 className="font-bold text-[22px] text-[#0f172a]">{item.title}</h3>
                <p className="text-[15px] text-[#334155]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Our Members Say (Figma node 954:1681) */}
      <section className="bg-white py-[72px]">
        <div className="mx-auto max-w-[1400px] px-[20px]">
          <h2 className="font-bold text-[34px] sm:text-[38px] text-[#101828] text-center">
            What Our Members Say
          </h2>

          <div className="mt-[40px] grid grid-cols-1 md:grid-cols-3 gap-[24px]">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-white border border-[#e5e7eb] rounded-[16px] p-[28px] flex flex-col justify-between gap-[20px] shadow-xs"
              >
                <div className="flex flex-col gap-[14px]">
                  <div className="flex items-center gap-[3px] text-[#ff6b00] text-[18px]">
                    ★★★★★
                  </div>
                  <p className="text-[15px] leading-[25px] text-[#374151] italic">{t.quote}</p>
                </div>
                <div className="flex items-center gap-[12px]">
                  <div className="size-[44px] rounded-full bg-[#e5e7eb] text-[#1f2937] font-bold text-[16px] flex items-center justify-center shrink-0">
                    {t.initial}
                  </div>
                  <div>
                    <p className="font-bold text-[15px] text-[#111827]">{t.name}</p>
                    <p className="text-[13px] text-[#6b7280]">
                      {t.role} · {t.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Choose Your Plan (Figma node 954:1774) */}
      <section id="cc-pricing" className="bg-white py-[72px] border-t border-[#f1f5f9]">
        <div className="mx-auto max-w-[1400px] px-[20px]">
          <div className="text-center max-w-[680px] mx-auto">
            <h2 className="font-bold text-[36px] leading-[48px] text-[#101828]">
              Choose Your Plan
            </h2>
            <p className="mt-[10px] text-[16px] text-[#6b7280]">All plans last for 365 days</p>

            {/* For myself vs For another user toggle */}
            <div className="mt-[20px] inline-flex flex-col items-center gap-[10px]">
              <div className="inline-grid grid-cols-2 rounded-full bg-[#f4f5f2] p-[4px]">
                <button
                  type="button"
                  onClick={() => setPurchasedFor('self')}
                  className={`rounded-full px-[18px] py-[8px] text-[14px] font-semibold transition-all cursor-pointer ${
                    purchasedFor === 'self'
                      ? 'bg-white text-[#010817] shadow-xs'
                      : 'text-[#5c645a] hover:text-[#010817]'
                  }`}
                >
                  For myself
                </button>
                <button
                  type="button"
                  onClick={() => setPurchasedFor('other')}
                  className={`rounded-full px-[18px] py-[8px] text-[14px] font-semibold transition-all cursor-pointer ${
                    purchasedFor === 'other'
                      ? 'bg-white text-[#010817] shadow-xs'
                      : 'text-[#5c645a] hover:text-[#010817]'
                  }`}
                >
                  Gift to another user
                </button>
              </div>
              {purchasedFor === 'other' && (
                <input
                  type="email"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder="Recipient email (optional — or share link/code after payment)"
                  className="w-full sm:w-[380px] rounded-full bg-[#f6f7f4] border border-[#e4e7e2] px-[18px] py-[10px] text-[14px] text-[#010817] outline-none focus:border-[#5fa619]"
                />
              )}
            </div>
          </div>

          <div className="mt-[40px] grid grid-cols-1 lg:grid-cols-3 gap-[24px] items-stretch">
            {CLUB_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-[16px] p-[28px] flex flex-col justify-between gap-[24px] ${
                  plan.featured
                    ? 'bg-gradient-to-b from-[#7ed321] to-[#5fa619] text-[#0f172a] shadow-xl ring-2 ring-[#5fa619]/30'
                    : 'bg-white border-[1.6px] border-[#e5e7eb] text-[#1f2937]'
                }`}
              >
                <div className="flex flex-col gap-[18px]">
                  <h3 className="font-bold text-[22px] leading-[32px]">{plan.name}</h3>
                  <div className="flex items-baseline gap-[6px]">
                    <span className="font-bold text-[38px] leading-none">
                      {formatNaira(plan.price)}
                    </span>
                    <span
                      className={`text-[14px] ${
                        plan.featured ? 'text-[#0f172a]/80' : 'text-[#6b7280]'
                      }`}
                    >
                      {plan.suffix}
                    </span>
                  </div>

                  <ul className="flex flex-col gap-[10px] pt-[8px]">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-[10px] text-[14px] leading-[21px]">
                        <img
                          src={plan.featured ? planCheckDark : planCheck}
                          alt=""
                          width={16}
                          height={16}
                          className="mt-[2px] shrink-0"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-[10px] pt-[12px]">
                  <button
                    type="button"
                    onClick={() => handleCheckoutPlan(plan)}
                    className={`h-[46px] w-full rounded-[8px] font-semibold text-[15px] transition-colors cursor-pointer ${
                      plan.featured
                        ? 'bg-[#ff6b00] hover:bg-[#e55f00] text-white'
                        : 'bg-[#7ed321] hover:bg-[#6bc11d] text-[#0f172a]'
                    }`}
                  >
                    Get Started
                  </button>
                  <button
                    type="button"
                    onClick={() => setTransferPlan(plan)}
                    className="h-[44px] w-full rounded-[8px] bg-white border border-[#e5e7eb] hover:bg-[#f9fafb] text-[#374151] font-medium text-[14px] inline-flex items-center justify-center gap-[8px] transition-colors cursor-pointer"
                  >
                    <img src={planTransfer} alt="" width={16} height={16} />
                    <span>Pay via Transfer</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Club Connect — Frequently Asked Questions */}
      <section id="cc-faq" className="bg-[#f8fafc] py-[72px] border-t border-[#e5e7eb]/70">
        <div className="mx-auto max-w-[1000px] px-[20px]">
          <div className="text-center max-w-[680px] mx-auto">
            <p className="font-semibold text-[13px] tracking-[2px] uppercase text-[#5fa619]">
              Club Connect FAQs
            </p>
            <h2 className="mt-[8px] font-bold text-[34px] sm:text-[38px] leading-tight text-[#101828]">
              Frequently Asked Questions
            </h2>
            <p className="mt-[12px] text-[16px] text-[#6b7280]">
              Everything you need to know about joining Club Connect, networking, offers, and
              membership benefits.
            </p>
          </div>

          <div className="mt-[40px] flex flex-col gap-[12px]">
            {(showAllFaqs ? CLUB_FAQS : CLUB_FAQS.slice(0, 6)).map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`bg-white rounded-[14px] border transition-colors ${
                    isOpen ? 'border-[#7ed321] shadow-xs' : 'border-[#e5e7eb]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-[22px] py-[18px] flex items-center justify-between gap-[16px] text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-[14px] min-w-0">
                      <span
                        className={`size-[28px] rounded-full text-[12px] font-bold flex items-center justify-center shrink-0 ${
                          isOpen
                            ? 'bg-[#7ed321] text-[#0f172a]'
                            : 'bg-[#f4f7f1] text-[#5fa619]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-semibold text-[16px] sm:text-[17px] text-[#0f172a]">
                        {item.q}
                      </span>
                    </div>
                    <span
                      className={`text-[22px] leading-none font-medium shrink-0 transition-transform ${
                        isOpen ? 'text-[#5fa619]' : 'text-[#6b7280]'
                      }`}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-[22px] pb-[20px] pl-[64px]">
                      <p className="text-[15px] leading-[24px] text-[#4b5563]">{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-[28px] flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllFaqs((v) => !v)}
              className="inline-flex items-center gap-[8px] h-[46px] px-[28px] rounded-full bg-white border border-[#d0d5dd] hover:border-[#5fa619] hover:bg-[#f4f7f1] text-[#0f172a] font-semibold text-[15px] transition-colors cursor-pointer"
            >
              <span>
                {showAllFaqs
                  ? 'Show fewer questions'
                  : `Read more (${CLUB_FAQS.length - 6} more questions)`}
              </span>
              <span aria-hidden="true">{showAllFaqs ? '↑' : '↓'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Start Growing with ClubConnect Today CTA (Figma node 954:2135) */}
      <section
        className="relative overflow-hidden py-[88px]"
        style={{
          backgroundImage:
            'linear-gradient(160deg, rgb(126, 211, 33) 0%, rgb(107, 193, 29) 50%, rgb(95, 166, 25) 100%)',
        }}
      >
        <img
          src={ctaBgLeft}
          alt=""
          className="hidden md:block absolute left-0 top-[20px] h-[380px] w-auto object-contain opacity-90 pointer-events-none"
        />
        <img
          src={ctaBgRight}
          alt=""
          className="hidden md:block absolute right-0 top-[20px] h-[360px] w-auto object-contain opacity-90 pointer-events-none"
        />

        <div className="relative mx-auto max-w-[768px] px-[24px] text-center flex flex-col items-center">
          <h2 className="font-bold text-[36px] sm:text-[48px] leading-[1.15] text-[#1f2937]">
            Start Growing with ClubConnect Today
          </h2>
          <p className="mt-[20px] font-medium text-[18px] sm:text-[20px] leading-[30px] text-[#1f2937]/80">
            Join thousands of Nigerian businesses already benefiting from our exclusive network
          </p>
          <button
            type="button"
            onClick={() => scrollTo('cc-pricing')}
            className="mt-[36px] bg-black hover:bg-[#1f2937] h-[56px] px-[32px] rounded-[10px] inline-flex items-center gap-[12px] font-semibold text-[18px] text-white shadow-lg transition-colors cursor-pointer"
          >
            <span>Get Started</span>
            <img src={ctaArrow} alt="" width={20} height={20} />
          </button>
          <p className="mt-[14px] text-[14px] text-black/70">No Hidden Fees. Cancel Anytime.</p>
        </div>
      </section>

      {/* Dark Footer (Figma node 954:2054) */}
      <footer id="cc-footer" className="bg-[#111827] text-white py-[60px]">
        <div className="mx-auto max-w-[1400px] px-[20px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-[32px]">
            <div className="lg:col-span-4 flex flex-col gap-[20px]">
              <img
                src={clubConnectLogo}
                alt="ClubConnect"
                className="h-[40px] w-auto object-contain object-left"
              />
              <p className="text-[15px] leading-[24px] text-[#d1d5db] max-w-[320px]">
                Nigeria’s premier business membership platform offering exclusive benefits.
              </p>
              <div className="flex items-center gap-[14px]">
                <img src={socialFb} alt="Facebook" width={22} height={22} />
                <img src={socialIg} alt="Instagram" width={22} height={22} />
                <img src={socialX} alt="X" width={22} height={22} />
                <img src={socialLi} alt="LinkedIn" width={22} height={22} />
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-[12px]">
              <h3 className="font-semibold text-[16px] text-white">Discover</h3>
              <ul className="flex flex-col gap-[8px] text-[14px] text-[#d1d5db]">
                {[
                  { label: 'Business', target: '23-cn-landing' as ScreenId },
                  { label: 'Deals', target: '26-deals-directory' as ScreenId },
                  { label: 'Gift Cards', target: '01-available' as ScreenId },
                  { label: 'Double December', target: '25-double-december' as ScreenId },
                  { label: 'Quote Request', target: '12-checkout-enter' as ScreenId },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.target)}
                      className="hover:text-[#95d700] cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-[12px]">
              <h3 className="font-semibold text-[16px] text-white">About</h3>
              <ul className="flex flex-col gap-[8px] text-[14px] text-[#d1d5db]">
                {[
                  { label: 'Advertise', target: '27-advertise' as ScreenId },
                  { label: 'How-To Guides', target: '28-how-to-list' as ScreenId },
                  { label: 'Dashboard', target: '00-dashboard' as ScreenId },
                  { label: 'Club Connect', target: '30-club-connect' as ScreenId },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.target)}
                      className="hover:text-[#95d700] cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-[12px]">
              <h3 className="font-semibold text-[16px] text-white">Newsletter</h3>
              <p className="text-[14px] text-[#d1d5db]">
                Subscribe to our newsletter to stay updated on the latest news and events.
              </p>
              {subscribed ? (
                <p className="text-[14px] font-semibold text-[#95d700]">✓ Subscribed!</p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newsletterEmail.trim()) setSubscribed(true);
                  }}
                  className="flex gap-[8px] mt-[4px]"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 bg-white/10 border border-white/20 rounded-[8px] px-[14px] py-[10px] text-[14px] text-white placeholder:text-white/50 outline-none focus:border-[#95d700]"
                  />
                  <button
                    type="submit"
                    className="bg-[#ff6b00] hover:bg-[#e55f00] px-[18px] py-[10px] rounded-[8px] font-semibold text-[14px] text-white cursor-pointer shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-[48px] pt-[24px] border-t border-white/10 text-center text-[13px] text-[#9ca3af]">
            © 2026 Connect Nigeria. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Figma Payment Breakdown Modal (with Pay with Gift Card) */}
      {selectedBreakdownPlan && (
        <PaymentBreakdownModal
          planName={selectedBreakdownPlan.name}
          subtotal={selectedBreakdownPlan.price}
          purchasedFor={purchasedFor}
          recipientEmail={
            purchasedFor === 'other' && recipientEmail.trim() ? recipientEmail.trim() : undefined
          }
          activeCards={activeCards}
          usedCards={usedCards}
          onConfirmGiftCardPayment={(code, amount, serviceTitle) =>
            onConfirmServicePayment(code, amount, serviceTitle)
          }
          onRecordFailedRedemption={onRecordFailedRedemption}
          onNavigate={onNavigate}
          onClose={() => setSelectedBreakdownPlan(null)}
        />
      )}

      {/* Pay via Bank Transfer Modal */}
      {transferPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-[20px]">
          <div className="bg-white rounded-[18px] max-w-[460px] w-full p-[28px] shadow-2xl flex flex-col gap-[16px]">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[20px] text-[#010817]">Pay via Bank Transfer</h3>
              <button
                type="button"
                onClick={() => setTransferPlan(null)}
                className="text-[14px] text-[#6b7280] hover:text-[#010817] cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-[14px] text-[#4b5563]">
              Transfer <span className="font-bold text-[#010817]">{formatNaira(transferPlan.price)}</span>{' '}
              for <span className="font-semibold text-[#010817]">{transferPlan.name}</span> to:
            </p>
            <div className="rounded-[12px] bg-[#f4f7f1] p-[16px] text-[14px] flex flex-col gap-[6px]">
              <p>
                <span className="text-[#6b7280]">Bank:</span>{' '}
                <span className="font-semibold text-[#010817]">Providus Bank</span>
              </p>
              <p>
                <span className="text-[#6b7280]">Account Number:</span>{' '}
                <span className="font-bold text-[#010817]">1304829105</span>
              </p>
              <p>
                <span className="text-[#6b7280]">Account Name:</span>{' '}
                <span className="font-semibold text-[#010817]">Connect Nigeria Services Ltd</span>
              </p>
            </div>
            <div className="flex flex-col gap-[10px]">
              <button
                type="button"
                onClick={() => {
                  const p = transferPlan;
                  setTransferPlan(null);
                  handleCheckoutPlan(p);
                }}
                className="w-full h-[46px] rounded-[10px] bg-[#1b7a10] hover:bg-[#166b0d] text-white font-semibold text-[15px] cursor-pointer"
              >
                Or pay with Gift Card / Card instead
              </button>
              <button
                type="button"
                onClick={() => setTransferPlan(null)}
                className="w-full h-[42px] rounded-[10px] border border-[#d0d5dd] text-[#010817] font-semibold text-[14px] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
