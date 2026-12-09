import { ActionButton } from '../components/Buttons';
import { formatNaira } from '../data/giftCards';
import type { CheckoutOrder, ScreenId } from '../types/giftCard';

interface AdvertiseScreenProps {
  onStartCheckout: (order: CheckoutOrder) => void;
  onNavigate: (screen: ScreenId) => void;
}

const AD_FORMATS = [
  {
    badge: 'Leaderboard Banner (728×90)',
    title: 'Display Banners',
    desc: 'High-visibility placements across our most trafficked pages. Perfect for brand awareness and direct response.',
    bullets: ['Homepage takeover available', 'Mobile optimized', 'Gift Card & Card checkout'],
    price: 5000,
    unit: '/ day',
  },
  {
    badge: 'Sponsored Content',
    title: 'Newsletter Sponsorship',
    desc: 'Reach 150K+ engaged subscribers directly in their inbox with our dedicated newsletter placements.',
    bullets: ['25% avg open rate', 'Exclusive placement options', 'Real-time click tracking'],
    price: 25000,
    unit: '/ blast',
  },
  {
    badge: 'High-Traffic Editorial',
    title: 'Editorial Content',
    desc: 'Promote your brand through sponsored articles and link insertions placed directly within our high-traffic feeds.',
    bullets: ['Sponsored posts & features', 'Contextual link insertions', 'SEO-friendly permanent URL'],
    price: 15000,
    unit: '/ post',
  },
];

export function AdvertiseScreen({
  onStartCheckout,
  onNavigate,
}: AdvertiseScreenProps) {
  const handleBookFormat = (format: (typeof AD_FORMATS)[number]) => {
    onStartCheckout({
      title: `Self-Serve Ad — ${format.title}`,
      category: 'Advertise',
      orderId: `AD-${Math.floor(10000 + Math.random() * 90000)}`,
      vendor: 'Connect Nigeria Advertising',
      total: format.price,
      purchasedFor: 'self',
    });
  };

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[40px] px-[24px] md:px-[64px] pt-[32px] pb-[56px] font-archivo">
      {/* Hero */}
      <section className="rounded-[24px] bg-gradient-to-br from-[#0f172a] via-[#102e1d] to-[#006e21] p-[36px] lg:p-[56px] text-white flex flex-col gap-[18px]">
        <span className="inline-flex w-fit rounded-full bg-white/15 px-[14px] py-[5px] text-[12px] font-bold uppercase tracking-wider text-[#bef264]">
          Self-serve advertising platform
        </span>
        <h1 className="text-[36px] sm:text-[48px] font-extrabold leading-[1.1] max-w-[760px]">
          Advertise Smarter. Reach the Right Nigerians.
        </h1>
        <p className="text-[16px] sm:text-[18px] text-white/85 max-w-[660px] leading-relaxed">
          Create targeted ads in minutes — choose your audience, format, and budget. Pay in Naira
          using your debit card or any Connect Nigeria Gift Card.
        </p>
        <div className="flex flex-wrap gap-[12px] pt-[8px]">
          <ActionButton variant="primary" onClick={() => onNavigate('25-double-december')}>
            Explore 2X Ad Bundles
          </ActionButton>
          <ActionButton variant="secondary" onClick={() => onNavigate('01-available')}>
            Buy Ad Gift Card
          </ActionButton>
        </div>
      </section>

      {/* 3 Simple Steps */}
      <section className="flex flex-col gap-[20px]">
        <h2 className="text-[28px] font-bold text-[#010817]">Launch in 3 Simple Steps</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
          {[
            {
              step: '1. Build Your Audience',
              desc: 'Select your target demographics, Nigerian states/cities, and business interests.',
            },
            {
              step: '2. Choose Your Format',
              desc: 'Upload your creative or select from display banners, video, or newsletter placements.',
            },
            {
              step: '3. Launch & Track',
              desc: 'Set your budget, pay with Gift Card or Card, and monitor clicks in real time.',
            },
          ].map((s) => (
            <div
              key={s.step}
              className="bg-white rounded-[16px] border border-[#e5e7eb] p-[24px] flex flex-col gap-[8px]"
            >
              <h3 className="text-[18px] font-bold text-[#010817]">{s.step}</h3>
              <p className="text-[14px] text-[#475467] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Formats That Drive Results */}
      <section className="flex flex-col gap-[20px]">
        <div>
          <h2 className="text-[28px] font-bold text-[#010817]">Formats That Drive Results</h2>
          <p className="text-[15px] text-[#64748b] mt-[4px]">
            Pick any format below to launch immediately via Gift Card or Card checkout.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
          {AD_FORMATS.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-[16px] border border-[#e5e7eb] p-[28px] flex flex-col gap-[14px] shadow-xs"
            >
              <span className="inline-flex w-fit rounded-full bg-[#eef8ec] px-[10px] py-[3px] text-[12px] font-semibold text-[#1b7a10]">
                {f.badge}
              </span>
              <h3 className="text-[22px] font-bold text-[#010817]">{f.title}</h3>
              <p className="text-[14px] text-[#475467] leading-relaxed">{f.desc}</p>
              <ul className="flex flex-col gap-[6px] text-[13px] text-[#344054]">
                {f.bullets.map((b) => (
                  <li key={b}>✓ {b}</li>
                ))}
              </ul>
              <p className="text-[24px] font-extrabold text-[#010817] mt-[6px]">
                From {formatNaira(f.price)}{' '}
                <span className="text-[14px] font-normal text-[#64748b]">{f.unit}</span>
              </p>
              <div className="mt-auto pt-[8px]">
                <ActionButton
                  variant="primary"
                  onClick={() => handleBookFormat(f)}
                  className="w-full"
                >
                  Book {f.title}
                </ActionButton>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white rounded-[20px] border border-[#e5e7eb] p-[28px] lg:p-[36px] flex flex-col gap-[20px]">
        <h2 className="text-[24px] font-bold text-[#010817]">Trusted by Growing Businesses</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
          {[
            {
              quote:
                'Switching to Connect Nigeria for our local ad campaigns increased our lead generation by 40%.',
              author: 'Tunde O.',
              role: 'Marketing Director, TechStart',
              metric: '+40% Lead Gen',
            },
            {
              quote:
                'We sold out our event tickets a week early thanks to the targeted newsletter blast.',
              author: 'Amina B.',
              role: 'Event Coordinator',
              metric: '4x ROI',
            },
            {
              quote:
                'As a small business, I appreciate the flexibility to start with a small budget and scale up easily.',
              author: 'Chidi E.',
              role: 'E-commerce Owner',
              metric: 'Scalable Spend',
            },
          ].map((t) => (
            <div key={t.author} className="rounded-[14px] bg-[#f8fafc] p-[20px] flex flex-col gap-[12px]">
              <span className="inline-flex w-fit rounded-full bg-[#d7f1d3] px-[10px] py-[2px] text-[12px] font-bold text-[#1b7a10]">
                {t.metric}
              </span>
              <p className="text-[14px] text-[#344054] leading-relaxed">“{t.quote}”</p>
              <div className="mt-auto">
                <p className="text-[14px] font-bold text-[#010817]">{t.author}</p>
                <p className="text-[12px] text-[#64748b]">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
