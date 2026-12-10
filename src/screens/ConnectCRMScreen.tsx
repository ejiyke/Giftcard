import { useState } from 'react';
import connectCrmLogo from '../assets/connect-crm/connectcrm-logo.png';
import dashboardPreview from '../assets/connect-crm/dashboard-preview.png';
import heroDashboard from '../assets/connect-crm/hero-dashboard.png';
import iconArrow from '../assets/connect-crm/icon-arrow.svg';
import iconCheck from '../assets/connect-crm/icon-check.svg';
import iconFeat1 from '../assets/connect-crm/icon-feat-1.svg';
import iconFeat2 from '../assets/connect-crm/icon-feat-2.svg';
import iconFeat3 from '../assets/connect-crm/icon-feat-3.svg';
import iconFeat4 from '../assets/connect-crm/icon-feat-4.svg';
import iconFeat5 from '../assets/connect-crm/icon-feat-5.svg';
import iconFeat6 from '../assets/connect-crm/icon-feat-6.svg';
import iconGrowth from '../assets/connect-crm/icon-growth.svg';
import { PaymentBreakdownModal } from '../components/PaymentBreakdownModal';
import type { GiftCardItem, ScreenId } from '../types/giftCard';

interface ConnectCRMScreenProps {
  activeCards: GiftCardItem[];
  usedCards: GiftCardItem[];
  onConfirmServicePayment: (code: string, deductionAmount: number, serviceTitle?: string) => void;
  onRecordFailedRedemption: () => void;
  onNavigate: (screen: ScreenId) => void;
}

const CRM_FEATURES = [
  {
    icon: iconFeat1,
    title: 'Lead Management',
    desc: 'Capture and organize leads effortlessly with automated tagging and source tracking.',
  },
  {
    icon: iconFeat2,
    title: 'Deal Tracking',
    desc: 'Visualize your sales pipeline and close faster with our drag-and-drop deal boards.',
  },
  {
    icon: iconFeat3,
    title: 'Client Management',
    desc: 'Maintain detailed profiles of every client, including interaction history and preferences.',
  },
  {
    icon: iconFeat4,
    title: 'Campaign Management',
    desc: 'Organize contacts under companies and manage relationships in one structured view.',
  },
  {
    icon: iconFeat5,
    title: 'Smart Follow-ups',
    desc: 'Create reminders and stay on top of every lead so no opportunity slips through the cracks.',
  },
  {
    icon: iconFeat6,
    title: 'Campaigns',
    desc: 'Execute targeted marketing campaigns directly from your CRM data for higher ROI.',
  },
];

const CRM_PRO_FEATURES = [
  'Lead Management',
  'Deal Tracking',
  'Client Management',
  'Company Management',
  'Smart Follow Ups',
  'Campaign Management',
  'Real Time Notifications',
  'Performance Dashboard',
];

const CRM_FAQS = [
  {
    q: 'What is ConnectCRM?',
    a: 'ConnectCRM helps businesses manage leads, customers, sales, marketing, and support activities in one platform.',
  },
  {
    q: 'Who can use ConnectCRM?',
    a: 'Business owners, sales teams, marketing professionals, and customer support teams can use ConnectCRM.',
  },
  {
    q: 'How do I create an account?',
    a: 'Complete the registration process by verifying your email, setting up your company, and creating your password.',
  },
  {
    q: 'Can I invite my team?',
    a: 'Yes, you can invite team members individually or upload their details using a CSV file.',
  },
  {
    q: 'Can I import existing customer data?',
    a: 'Yes, you can upload existing leads and contacts using CSV files.',
  },
  {
    q: 'What is a lead?',
    a: 'A lead is a potential customer who may be interested in your products or services.',
  },
  {
    q: 'Can I track my leads?',
    a: 'Yes, you can track leads through different stages, from New to Won or Lost.',
  },
  {
    q: 'What happens when I win a lead?',
    a: 'You can convert a lead marked as Won into a client record.',
  },
  {
    q: 'What is the difference between leads and clients?',
    a: 'Leads are potential customers, while clients are established customer records.',
  },
  {
    q: 'What is a deal?',
    a: 'A deal represents a potential sales opportunity that you can track through your sales pipeline.',
  },
  {
    q: 'Can I track my sales performance?',
    a: 'Yes, the dashboard and reports provide insights into deals, revenue forecasts, and sales performance.',
  },
  {
    q: 'Can I create marketing campaigns?',
    a: 'Yes, you can create campaigns and target your leads, clients, and businesses.',
  },
  {
    q: 'Can I manage customer complaints?',
    a: 'Yes, the Support module allows you to create, assign, and track customer support tickets.',
  },
  {
    q: 'Can I assign tasks to team members?',
    a: 'Yes, you can assign tasks, set deadlines, and schedule reminders.',
  },
  {
    q: 'Will ConnectCRM remind me about tasks?',
    a: 'Yes, the platform supports email and pop-up reminders.',
  },
  {
    q: 'Can I generate reports?',
    a: 'Yes, you can generate sales, marketing, and support reports.',
  },
  {
    q: 'Can I export my reports?',
    a: 'Yes, reports can be exported in PDF and CSV formats.',
  },
  {
    q: 'Can I use ConnectCRM on mobile?',
    a: 'Yes, the platform supports mobile-friendly layouts for easier navigation.',
  },
];

export function ConnectCRMScreen({
  activeCards,
  usedCards,
  onConfirmServicePayment,
  onRecordFailedRedemption,
  onNavigate,
}: ConnectCRMScreenProps) {
  const [isYearly, setIsYearly] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);

  const planPrice = isYearly ? 10000 : 1000;
  const planTitle = isYearly ? 'ConnectCRM Pro Yearly' : 'ConnectCRM Pro Monthly';

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#101828] font-archivo flex flex-col">
      {/* Header (Figma node 959:794) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-[4px] border-b border-[#f3f4f6]">
        <div className="mx-auto flex h-[64px] max-w-[1280px] items-center justify-between px-[20px] lg:px-[32px]">
          <button
            type="button"
            onClick={() => onNavigate('23-cn-landing')}
            className="h-[40px] w-[104px] cursor-pointer shrink-0"
            aria-label="ConnectCRM Home"
          >
            <img
              src={connectCrmLogo}
              alt="ConnectCRM"
              className="h-full w-full object-contain object-left"
            />
          </button>

          <nav className="hidden md:flex items-center gap-[28px] text-[15px] text-[#667085]">
            <button
              type="button"
              onClick={() => scrollTo('crm-features')}
              className="hover:text-[#101828] transition-colors cursor-pointer"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => scrollTo('crm-how-it-works')}
              className="hover:text-[#101828] transition-colors cursor-pointer"
            >
              How it works
            </button>
            <button
              type="button"
              onClick={() => scrollTo('crm-pricing')}
              className="hover:text-[#101828] transition-colors cursor-pointer"
            >
              Pricing
            </button>
            <button
              type="button"
              onClick={() => scrollTo('crm-faq')}
              className="hover:text-[#101828] transition-colors cursor-pointer"
            >
              FAQs
            </button>
            <button
              type="button"
              onClick={() => onNavigate('00-dashboard')}
              className="hover:text-[#101828] transition-colors cursor-pointer"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => setShowCheckoutModal(true)}
              className="h-[36px] px-[16px] rounded-[10px] bg-[#1b7a10] hover:bg-[#166b0d] text-white font-medium text-[14px] transition-colors cursor-pointer"
            >
              Get started
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setShowCheckoutModal(true)}
            className="md:hidden h-[36px] px-[14px] rounded-[10px] bg-[#1b7a10] text-white font-medium text-[13px] cursor-pointer"
          >
            Get started
          </button>
        </div>
      </header>

      {/* Hero Section (Figma node 959:396) */}
      <section className="bg-[#f6f8f6] py-[64px] lg:py-[112px]">
        <div className="mx-auto max-w-[1280px] px-[20px] lg:px-[32px] grid grid-cols-1 lg:grid-cols-2 gap-[48px] items-center">
          <div className="flex flex-col items-start">
            <h1 className="font-bold text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.04] text-[#101828]">
              All-in-one CRM for managing{' '}
              <span className="text-[#84cc16]">leads</span>,{' '}
              <span className="text-[#84cc16]">clients</span>, and{' '}
              <span className="text-[#84cc16]">deals</span>
            </h1>
            <p className="mt-[24px] text-[17px] sm:text-[18px] leading-[29px] text-[#475569]">
              ConnectCRM is an all-in-one CRM platform designed to streamline your sales process,
              manage customer relationships, and drive business growth with powerful automation and
              insights.
            </p>
            <div className="mt-[32px] flex flex-wrap items-center gap-[16px]">
              <button
                type="button"
                onClick={() => setShowCheckoutModal(true)}
                className="h-[58px] px-[32px] rounded-[24px] bg-[#1b7a10] hover:bg-[#166b0d] text-white font-medium text-[17px] transition-colors cursor-pointer"
              >
                Get Started Today
              </button>
              <button
                type="button"
                onClick={() => scrollTo('crm-pricing')}
                className="h-[58px] px-[32px] rounded-[24px] bg-white border border-[#e2e8f0] hover:bg-[#f8fafc] text-[#0f172a] font-medium text-[17px] transition-colors cursor-pointer"
              >
                View pricing
              </button>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <img
              src={heroDashboard}
              alt="ConnectCRM Dashboard Preview"
              className="w-full max-w-[584px] h-auto object-contain rounded-[16px]"
            />
            <div className="absolute -bottom-[12px] left-0 sm:-left-[12px] bg-white border border-[#e1e7ef] rounded-[24px] p-[18px] sm:p-[22px] shadow-[0px_20px_30px_rgba(0,0,0,0.14)] flex items-center gap-[12px]">
              <div className="size-[48px] rounded-full bg-[#95d700]/20 flex items-center justify-center shrink-0">
                <img src={iconGrowth} alt="" width={24} height={24} />
              </div>
              <div>
                <p className="font-bold text-[11px] uppercase tracking-wider text-[#64748b]">
                  Revenue Growth
                </p>
                <p className="font-bold text-[19px] text-[#0f172a] leading-tight mt-[2px]">
                  +24% this month
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Powerful Features for Your Business (Figma node 959:431) */}
      <section id="crm-features" className="bg-white py-[80px]">
        <div className="mx-auto max-w-[1280px] px-[20px] lg:px-[32px]">
          <div className="text-center max-w-[672px] mx-auto">
            <h2 className="font-bold text-[32px] sm:text-[36px] leading-[40px] text-[#101828]">
              Powerful Features for Your Business
            </h2>
            <p className="mt-[14px] text-[16px] leading-[24px] text-[#475569]">
              Everything you need to scale. Manage every aspect of your customer relationship
              lifecycle in one place.
            </p>
          </div>

          <div className="mt-[56px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[28px]">
            {CRM_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="bg-[#f6f8f6] border border-[#f1f5f9] rounded-[24px] p-[24px] flex flex-col items-start gap-[14px]"
              >
                <img src={feat.icon} alt="" width={33} height={33} />
                <h3 className="font-semibold text-[20px] leading-[28px] text-[#101828]">
                  {feat.title}
                </h3>
                <p className="text-[15px] leading-[25px] text-[#667085]">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works (Figma node 959:511) */}
      <section id="crm-how-it-works" className="bg-[#f9fafb] py-[80px]">
        <div className="mx-auto max-w-[1280px] px-[20px] lg:px-[32px]">
          <div className="text-center">
            <h2 className="font-bold text-[32px] sm:text-[36px] leading-[40px] text-[#101828]">
              How it works
            </h2>
            <p className="mt-[12px] text-[18px] text-[#475569]">
              Simple, streamlined, and effective.
            </p>
          </div>

          <div className="mt-[56px] grid grid-cols-1 md:grid-cols-3 gap-[32px]">
            {[
              {
                num: '1',
                title: 'Connect your sources',
                desc: 'Import your existing contacts or connect your website and social leads automatically.',
              },
              {
                num: '2',
                title: 'Track the pipeline',
                desc: 'Move leads through customized stages and manage daily tasks with our intuitive interface.',
              },
              {
                num: '3',
                title: 'Engage and scale',
                desc: 'Send campaigns and automated message sequences to nurture clients, follow up consistently, and convert more deals.',
              },
            ].map((step) => (
              <div key={step.num} className="flex flex-col items-center text-center">
                <div className="size-[64px] rounded-full bg-[#84cc16] text-white font-bold text-[24px] flex items-center justify-center shadow-xs">
                  {step.num}
                </div>
                <h3 className="mt-[22px] font-semibold text-[20px] text-[#101828]">
                  {step.title}
                </h3>
                <p className="mt-[10px] text-[15px] leading-[25px] text-[#667085] max-w-[360px]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simple, Transparent Pricing (Figma node 959:557) */}
      <section id="crm-pricing" className="bg-[#34bb25]/5 py-[80px]">
        <div className="mx-auto max-w-[896px] px-[20px] lg:px-[32px] flex flex-col items-center">
          <h2 className="font-bold text-[32px] sm:text-[36px] leading-[40px] text-[#101828] text-center">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-[12px] text-[18px] text-[#667085] text-center">
            Professional features at a fraction of the cost.
          </p>

          {/* Monthly / Yearly Toggle */}
          <div className="mt-[36px] flex flex-wrap items-center justify-center gap-[12px]">
            <span
              className={`text-[14px] font-medium ${
                !isYearly ? 'text-[#101828] font-semibold' : 'text-[#667085]'
              }`}
            >
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={isYearly}
              onClick={() => setIsYearly((v) => !v)}
              className={`w-[44px] h-[24px] rounded-full p-[4px] flex items-center transition-colors cursor-pointer ${
                isYearly ? 'bg-[#84cc16] justify-end' : 'bg-[#d1d5db] justify-start'
              }`}
              aria-label="Toggle yearly billing"
            >
              <span className="size-[16px] rounded-full bg-white shadow-xs" />
            </button>
            <span
              className={`text-[14px] font-medium ${
                isYearly ? 'text-[#101828] font-semibold' : 'text-[#667085]'
              }`}
            >
              Yearly
            </span>
            <span className="rounded-[10px] bg-[#84cc16]/15 px-[10px] py-[3px] text-[12px] font-semibold text-[#4d7c0f] shadow-2xs">
              SAVE ₦2K ANNUALLY
            </span>
          </div>

          {/* Pricing Card */}
          <div className="relative mt-[44px] w-full max-w-[448px] bg-white border-[1.6px] border-[#84cc16] rounded-[12px] p-[32px] shadow-[0px_10px_24px_rgba(0,0,0,0.08)] flex flex-col items-center">
            <span className="absolute -top-[13px] rounded-[10px] bg-[#84cc16] px-[12px] py-[3px] text-[12px] font-semibold text-white shadow-xs">
              MOST POPULAR
            </span>

            <h3 className="font-bold text-[24px] text-[#101828] text-center">{planTitle}</h3>
            <div className="mt-[14px] flex items-baseline justify-center gap-[4px]">
              <span className="font-bold text-[48px] leading-none text-[#101828]">
                ₦{planPrice.toLocaleString('en-NG')}
              </span>
              <span className="text-[18px] text-[#667085]">{isYearly ? '/yr' : '/mo'}</span>
            </div>
            <p className="mt-[8px] text-[14px] text-[#667085] text-center">
              Paid-only premium access to all features · Gift Card eligible
            </p>

            <ul className="w-full py-[28px] flex flex-col gap-[14px]">
              {CRM_PRO_FEATURES.map((item) => (
                <li key={item} className="flex items-center gap-[12px]">
                  <span className="size-[20px] rounded-full bg-[#84cc16]/15 flex items-center justify-center shrink-0">
                    <img src={iconCheck} alt="" width={12} height={12} />
                  </span>
                  <span className="text-[16px] text-[#101828]">{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setShowCheckoutModal(true)}
              className="w-full h-[50px] rounded-[10px] bg-[#1b7a10] hover:bg-[#166b0d] text-white font-semibold text-[17px] transition-colors cursor-pointer"
            >
              Subscribe Now
            </button>
          </div>
        </div>
      </section>

      {/* Why ConnectCRM? (Figma node 959:659) */}
      <section className="bg-[#f9fafb] py-[80px]">
        <div className="mx-auto max-w-[1280px] px-[20px] lg:px-[32px] grid grid-cols-1 lg:grid-cols-2 gap-[48px] items-center">
          <div className="flex flex-col items-start">
            <h2 className="font-bold text-[32px] sm:text-[36px] leading-[40px] text-[#101828]">
              Why ConnectCRM?
            </h2>

            <div className="mt-[32px] flex flex-col gap-[24px]">
              {[
                {
                  title: 'Cloud-based Accessibility',
                  desc: 'Access your data anywhere, anytime. Our cloud infrastructure ensures 99.9% uptime for your sales team.',
                },
                {
                  title: 'Secure Data Protection',
                  desc: 'Enterprise-grade encryption keeps your sensitive client information and deal data safe and private.',
                },
                {
                  title: 'Lightening Fast Performance',
                  desc: 'Built for speed. No bloatware or unnecessary menus to slow down your workflow.',
                },
              ].map((pillar) => (
                <div key={pillar.title} className="flex items-start gap-[16px]">
                  <div className="mt-[3px] size-[24px] rounded-full bg-[#84cc16] flex items-center justify-center shrink-0">
                    <img src={iconArrow} alt="" width={16} height={16} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[18px] text-[#101828]">{pillar.title}</h3>
                    <p className="mt-[6px] text-[15px] leading-[24px] text-[#667085]">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowCheckoutModal(true)}
              className="mt-[32px] h-[50px] px-[32px] rounded-[24px] bg-[#1b7a10] hover:bg-[#166b0d] text-white font-medium text-[15px] transition-colors cursor-pointer"
            >
              Get started
            </button>
          </div>

          <div className="flex justify-center">
            <img
              src={dashboardPreview}
              alt="Business owner using ConnectCRM"
              className="w-full max-w-[560px] h-auto rounded-[24px] object-cover shadow-md"
            />
          </div>
        </div>
      </section>

      {/* ConnectCRM — Frequently Asked Questions (All 18 FAQs with Read More at 6) */}
      <section id="crm-faq" className="bg-white py-[80px] border-t border-[#f3f4f6]">
        <div className="mx-auto max-w-[960px] px-[20px] lg:px-[32px]">
          <div className="text-center max-w-[680px] mx-auto">
            <p className="font-semibold text-[13px] tracking-[2px] uppercase text-[#1b7a10]">
              ConnectCRM FAQs
            </p>
            <h2 className="mt-[8px] font-bold text-[32px] sm:text-[36px] leading-tight text-[#101828]">
              Frequently Asked Questions
            </h2>
            <p className="mt-[12px] text-[16px] text-[#667085]">
              Answers to common questions about leads, pipelines, campaigns, support tickets, and
              reporting in ConnectCRM.
            </p>
          </div>

          <div className="mt-[40px] flex flex-col gap-[12px]">
            {(showAllFaqs ? CRM_FAQS : CRM_FAQS.slice(0, 6)).map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`bg-[#f6f8f6] rounded-[16px] border transition-colors ${
                    isOpen ? 'border-[#84cc16] bg-white shadow-xs' : 'border-[#f1f5f9]'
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
                            ? 'bg-[#84cc16] text-white'
                            : 'bg-white text-[#1b7a10] border border-[#e2e8f0]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-semibold text-[16px] sm:text-[17px] text-[#101828]">
                        {item.q}
                      </span>
                    </div>
                    <span
                      className={`text-[22px] leading-none font-medium shrink-0 ${
                        isOpen ? 'text-[#1b7a10]' : 'text-[#667085]'
                      }`}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-[22px] pb-[20px] pl-[64px]">
                      <p className="text-[15px] leading-[24px] text-[#475569]">{item.a}</p>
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
              className="inline-flex items-center gap-[8px] h-[46px] px-[28px] rounded-full bg-white border border-[#d0d5dd] hover:border-[#84cc16] hover:bg-[#f6f8f6] text-[#101828] font-semibold text-[15px] transition-colors cursor-pointer"
            >
              <span>
                {showAllFaqs
                  ? 'Show fewer questions'
                  : `Read more (${CRM_FAQS.length - 6} more questions)`}
              </span>
              <span aria-hidden="true">{showAllFaqs ? '↑' : '↓'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Ready to scale your business? (Figma node 959:707) */}
      <section className="relative overflow-hidden bg-[#101828] py-[80px] text-center">
        <div className="pointer-events-none absolute -right-[100px] -top-[80px] size-[360px] rounded-full bg-[#95d700]/15 blur-[36px]" />
        <div className="pointer-events-none absolute -left-[120px] top-[40px] size-[360px] rounded-full bg-[#95d700]/15 blur-[36px]" />

        <div className="relative mx-auto max-w-[896px] px-[24px] flex flex-col items-center">
          <h2 className="font-bold text-[36px] sm:text-[48px] leading-tight text-white">
            Ready to scale your business?
          </h2>
          <p className="mt-[16px] max-w-[672px] text-[17px] sm:text-[18px] leading-[28px] text-[#cbd5e1]">
            Join hundreds of high-growth companies using ConnectCRM to manage their entire sales
            lifecycle. No free trials, just results.
          </p>
          <button
            type="button"
            onClick={() => setShowCheckoutModal(true)}
            className="mt-[32px] h-[56px] px-[32px] rounded-[10px] bg-[#1b7a10] hover:bg-[#166b0d] text-white font-semibold text-[18px] transition-colors cursor-pointer"
          >
            Subscribe Now
          </button>
        </div>
      </section>

      {/* Footer (Figma node 959:721) */}
      <footer className="bg-white border-t border-[#f3f4f6] py-[48px]">
        <div className="mx-auto max-w-[1280px] px-[20px] lg:px-[32px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[32px]">
            <div className="flex flex-col gap-[14px]">
              <div className="flex items-center gap-[8px]">
                <span className="size-[32px] rounded-[12px] bg-[#84cc16] text-white font-bold text-[18px] flex items-center justify-center">
                  C
                </span>
                <span className="font-bold text-[20px] text-[#101828]">ConnectCRM</span>
              </div>
              <p className="text-[14px] leading-[20px] text-[#667085]">
                The smarter way to manage your small business sales and customer relationships.
                Built for Nigeria, ready for the world.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[16px] text-[#101828]">Product</h3>
              <ul className="mt-[14px] flex flex-col gap-[8px] text-[14px] text-[#667085]">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo('crm-features')}
                    className="hover:text-[#101828] cursor-pointer"
                  >
                    Features
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo('crm-pricing')}
                    className="hover:text-[#101828] cursor-pointer"
                  >
                    Pricing
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('01-available')}
                    className="hover:text-[#101828] cursor-pointer"
                  >
                    Gift Cards
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('30-club-connect')}
                    className="hover:text-[#101828] cursor-pointer"
                  >
                    Club Connect
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-[16px] text-[#101828]">Company</h3>
              <ul className="mt-[14px] flex flex-col gap-[8px] text-[14px] text-[#667085]">
                {['About', 'Blog', 'Careers', 'Contact'].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => onNavigate('23-cn-landing')}
                      className="hover:text-[#101828] cursor-pointer"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-[16px] text-[#101828]">Support</h3>
              <ul className="mt-[14px] flex flex-col gap-[8px] text-[14px] text-[#667085]">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo('crm-faq')}
                    className="hover:text-[#101828] cursor-pointer"
                  >
                    Help Center &amp; FAQs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('28-how-to-list')}
                    className="hover:text-[#101828] cursor-pointer"
                  >
                    Tutorials
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('00-dashboard')}
                    className="hover:text-[#101828] cursor-pointer"
                  >
                    Dashboard
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-[36px] pt-[28px] border-t border-[#f3f4f6] text-center flex flex-col gap-[8px]">
            <p className="text-[14px] text-[#667085]">© 2026 ConnectCRM. All rights reserved.</p>
            <p className="text-[15px] text-[#6b7280]">
              Built with ❤️ by <span className="text-[#84cc16] font-semibold">ConnectNigeria</span>{' '}
              powered by Jesus Christ
            </p>
          </div>
        </div>
      </footer>

      {/* Payment Breakdown Modal (with Pay with Gift Card) */}
      {showCheckoutModal && (
        <PaymentBreakdownModal
          planName={planTitle}
          subtotal={planPrice}
          purchasedFor="self"
          activeCards={activeCards}
          usedCards={usedCards}
          onConfirmGiftCardPayment={(code, amount, serviceTitle) =>
            onConfirmServicePayment(code, amount, serviceTitle)
          }
          onRecordFailedRedemption={onRecordFailedRedemption}
          onNavigate={onNavigate}
          onClose={() => setShowCheckoutModal(false)}
        />
      )}
    </div>
  );
}
