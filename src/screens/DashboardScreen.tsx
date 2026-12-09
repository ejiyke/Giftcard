import type { ScreenId } from '../types/giftCard';
import cnIcon from '../assets/dashboard/cn-icon.svg';
import bellIcon from '../assets/dashboard/bell.svg';
import navDashboard from '../assets/dashboard/nav-dashboard.svg';
import navClub from '../assets/dashboard/nav-club.svg';
import navQuote from '../assets/dashboard/nav-quote.svg';
import chevronRight from '../assets/dashboard/chevron-right.svg';
import navBusiness from '../assets/dashboard/nav-business.svg';
import navFavorites from '../assets/dashboard/nav-favorites.svg';
import navMessages from '../assets/dashboard/nav-messages.svg';
import navAdverts from '../assets/dashboard/nav-adverts.svg';
import navReferrals from '../assets/dashboard/nav-referrals.svg';
import navSettings from '../assets/dashboard/nav-settings.svg';
import navLogout from '../assets/dashboard/nav-logout.svg';
import plusIcon from '../assets/dashboard/plus.svg';
import statListings from '../assets/dashboard/stat-listings.svg';
import cardBusiness from '../assets/dashboard/card-business.svg';
import arrowRightSm from '../assets/dashboard/arrow-right-sm.svg';
import cardDeals from '../assets/dashboard/card-deals.svg';
import prodClub from '../assets/dashboard/prod-club.svg';
import arrowRight from '../assets/dashboard/arrow-right.svg';
import prodFeature from '../assets/dashboard/prod-feature.svg';
import prodCars from '../assets/dashboard/prod-cars.svg';
import prodEvents from '../assets/dashboard/prod-events.svg';
import prodQuote from '../assets/dashboard/prod-quote.svg';
import prodAdvertise from '../assets/dashboard/prod-advertise.svg';
import prodTraining from '../assets/dashboard/prod-training.svg';
import prodArticles from '../assets/dashboard/prod-articles.svg';
import mobileIcon from '../assets/dashboard/mobile-icon.svg';
import appStoreImg from '../assets/dashboard/app-store.png';
import googlePlayImg from '../assets/dashboard/google-play.png';
import mobilePreviewImg from '../assets/dashboard/mobile-preview.png';

interface DashboardScreenProps {
  activeGiftCardCount: number;
  onNavigate: (screen: ScreenId) => void;
}

const EXPLORE_PRODUCTS = [
  {
    icon: prodClub,
    title: 'Club Connect',
    desc: 'Join an exclusive community of business owners. Access BizMix events, training, featured listings, and premium leads.',
    cta: 'Join Club Connect',
    target: '24-product-detail' as ScreenId | null,
  },
  {
    icon: prodFeature,
    title: 'Feature Your Business',
    desc: 'Get your business listed on Connect Nigeria and be easily accessible to anyone searching online.',
    cta: 'Feature Your Business',
    target: null as ScreenId | null,
  },
  {
    icon: prodCars,
    title: 'List Your Cars',
    desc: "Sell or rent out your cars on Connect Nigeria's auto marketplace. Reach thousands of potential buyers.",
    cta: 'List a Car',
    target: null as ScreenId | null,
  },
  {
    icon: prodEvents,
    title: 'Events',
    desc: 'Promote your events to a broad audience. List conferences, workshops, and networking events on Connect Nigeria.',
    cta: 'Create Events',
    target: null as ScreenId | null,
  },
  {
    icon: prodQuote,
    title: 'Quote Request',
    desc: 'Get the best deals from trusted vendors in just a few clicks. Post what you need and receive competitive quotes.',
    cta: 'Request a Quote',
    target: '12-checkout-enter' as ScreenId,
  },
  {
    icon: prodAdvertise,
    title: 'Advertise with Us',
    desc: 'Promote your products and services at discounted rates, reaching over 1.2 million monthly visitors.',
    cta: 'Place an Ad',
    target: null as ScreenId | null,
  },
  {
    icon: prodTraining,
    title: 'Training',
    desc: 'Access free and discounted training and mentorship opportunities from our certified partners.',
    cta: 'Register for a Course',
    target: null as ScreenId | null,
  },
  {
    icon: prodArticles,
    title: 'Monday Articles',
    desc: 'Publish articles to establish your brand as an industry authority, with access to a broad business audience.',
    cta: 'Write an Article',
    target: null as ScreenId | null,
  },
];

export function DashboardScreen({
  activeGiftCardCount,
  onNavigate,
}: DashboardScreenProps) {
  return (
    <div className="min-h-screen bg-[#f6f7f9] flex flex-col lg:flex-row w-full">
      {/* Left Sidebar */}
      <aside className="bg-[#fdfdfd] border-b lg:border-b-0 lg:border-r border-[#f4f6f8] shadow-[-10px_10px_20px_0px_#ebebeb] w-full lg:w-[241px] shrink-0 flex flex-col justify-between px-[16px] py-[20px] lg:py-[24px] lg:min-h-screen">
        <div className="flex flex-col gap-[16px]">
          <div className="flex items-center justify-between w-full">
            <button
              type="button"
              onClick={() => onNavigate('23-cn-landing')}
              className="flex items-center gap-[8px] cursor-pointer"
              title="Go to Connect Nigeria Landing Page"
            >
              <img src={cnIcon} alt="Connect Nigeria" className="size-[40px]" />
              <span className="font-archivo font-semibold text-[13px] text-[#1b7a10]">
                CN Home ↗
              </span>
            </button>
            <button
              type="button"
              className="relative flex items-center justify-center w-[24px] h-[24px] cursor-pointer"
              aria-label="Notifications"
            >
              <img src={bellIcon} alt="" className="h-[22px] w-[18px] opacity-60" />
            </button>
          </div>

          <nav className="flex flex-col gap-[6px] pt-[8px]">
            <button
              type="button"
              onClick={() => onNavigate('00-dashboard')}
              className="bg-[#fff3e5] flex items-center justify-between p-[8px] rounded-[8px] w-full cursor-pointer"
            >
              <span className="flex items-center gap-[16px]">
                <img src={navDashboard} alt="" className="size-[18px]" />
                <span className="font-archivo text-[16px] leading-[24px] text-[#fc8102]">
                  Dashboard
                </span>
              </span>
            </button>

            <button
              type="button"
              className="flex items-center justify-between h-[40px] p-[8px] rounded-[8px] hover:bg-[#f4f6f8] w-full cursor-pointer"
            >
              <span className="flex items-center gap-[16px]">
                <img src={navClub} alt="" className="size-[18px]" />
                <span className="font-archivo text-[16px] leading-[24px] text-[#151821]">
                  Club Connect
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('12-checkout-enter')}
              className="flex items-center justify-between h-[40px] p-[8px] rounded-[8px] hover:bg-[#f4f6f8] w-full cursor-pointer"
            >
              <span className="flex items-center gap-[16px]">
                <img src={navQuote} alt="" className="h-[21px] w-[18px]" />
                <span className="font-archivo text-[16px] leading-[24px] text-[#151821]">
                  Quote Request
                </span>
              </span>
              <img src={chevronRight} alt="" className="size-[18px]" />
            </button>

            <button
              type="button"
              className="flex items-center justify-between h-[40px] p-[8px] rounded-[8px] hover:bg-[#f4f6f8] w-full cursor-pointer"
            >
              <span className="flex items-center gap-[16px]">
                <img src={navBusiness} alt="" className="size-[18px]" />
                <span className="font-archivo text-[16px] leading-[24px] text-[#151821]">
                  Business
                </span>
              </span>
              <img src={chevronRight} alt="" className="size-[18px]" />
            </button>

            <button
              type="button"
              className="flex items-center justify-between h-[40px] p-[8px] rounded-[8px] hover:bg-[#f4f6f8] w-full cursor-pointer"
            >
              <span className="flex items-center gap-[16px]">
                <img src={navQuote} alt="" className="h-[21px] w-[18px]" />
                <span className="font-archivo text-[16px] leading-[24px] text-[#151821]">
                  Listings
                </span>
              </span>
              <img src={chevronRight} alt="" className="size-[18px]" />
            </button>

            {/* Primary Sidebar Entry Point to Gift Cards */}
            <button
              type="button"
              onClick={() => onNavigate('01-available')}
              className="flex items-center justify-between h-[40px] p-[8px] rounded-[8px] hover:bg-[#ecfae8] w-full cursor-pointer transition-colors"
            >
              <span className="flex items-center gap-[16px]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="size-[18px] text-[#1b7a10] shrink-0"
                >
                  <path
                    d="M3.5 8.5H16.5V16C16.5 16.5523 16.0523 17 15.5 17H4.5C3.94772 17 3.5 16.5523 3.5 16V8.5Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2.5 5.5C2.5 4.94772 2.94772 4.5 3.5 4.5H16.5C17.0523 4.5 17.5 4.94772 17.5 5.5V8.5H2.5V5.5Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <path d="M10 4.5V17" stroke="currentColor" strokeWidth="1.6" />
                </svg>
                <span className="font-archivo font-medium text-[16px] leading-[24px] text-[#151821]">
                  Gift Cards
                </span>
              </span>
              <span className="bg-[#1b7a10] text-white font-archivo font-semibold text-[11px] leading-[14px] px-[7px] py-[2px] rounded-full">
                {activeGiftCardCount > 0 ? activeGiftCardCount : 'New'}
              </span>
            </button>

            <button
              type="button"
              className="flex items-center justify-between h-[40px] p-[8px] rounded-[8px] hover:bg-[#f4f6f8] w-full cursor-pointer"
            >
              <span className="flex items-center gap-[16px]">
                <img src={navFavorites} alt="" className="size-[18px]" />
                <span className="font-archivo text-[16px] leading-[24px] text-[#151821]">
                  Favorites
                </span>
              </span>
            </button>

            <button
              type="button"
              className="flex items-center justify-between h-[40px] p-[8px] rounded-[8px] hover:bg-[#f4f6f8] w-full cursor-pointer"
            >
              <span className="flex items-center gap-[16px]">
                <img src={navMessages} alt="" className="size-[18px]" />
                <span className="font-archivo text-[16px] leading-[24px] text-[#151821]">
                  Messages
                </span>
              </span>
            </button>

            <button
              type="button"
              className="flex items-center justify-between h-[40px] p-[8px] rounded-[8px] hover:bg-[#f4f6f8] w-full cursor-pointer"
            >
              <span className="flex items-center gap-[16px]">
                <img src={navAdverts} alt="" className="size-[18px]" />
                <span className="font-archivo text-[16px] leading-[24px] text-[#151821]">
                  Adverts
                </span>
              </span>
            </button>

            <div className="py-[10px]">
              <div className="border-t border-[#e5e7eb] w-full" />
            </div>
          </nav>
        </div>

        <div className="hidden lg:flex flex-col gap-[6px] pt-[8px]">
          <button
            type="button"
            className="flex items-center gap-[12px] h-[44px] px-[16px] rounded-[8px] hover:bg-[#f4f6f8] w-full cursor-pointer"
          >
            <img src={navReferrals} alt="" className="size-[22px]" />
            <span className="font-archivo text-[16px] text-[#151821]">Referrals</span>
          </button>
          <button
            type="button"
            className="flex items-center gap-[12px] h-[44px] px-[16px] rounded-[8px] hover:bg-[#f4f6f8] w-full cursor-pointer"
          >
            <img src={navSettings} alt="" className="size-[22px]" />
            <span className="font-archivo text-[16px] text-[#151821]">Settings</span>
          </button>
          <button
            type="button"
            className="flex items-center gap-[12px] h-[44px] px-[16px] rounded-[8px] hover:bg-[#fef2f2] w-full cursor-pointer"
          >
            <img src={navLogout} alt="" className="size-[22px]" />
            <span className="font-archivo text-[16px] text-[#ef4444]">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 bg-white flex flex-col min-w-0">
        {/* Top Header */}
        <header className="bg-white border-b border-[#e5e7eb] min-h-[64px] flex flex-wrap items-center justify-between gap-[12px] px-[20px] md:px-[32px] py-[10px]">
          <div className="flex flex-col gap-[2px]">
            <p className="font-archivo text-[11px] leading-[16px] text-[#9ca3af]">
              Home › My Listings
            </p>
            <h1 className="font-archivo font-semibold text-[20px] leading-[22px] text-[#111827]">
              My Listings
            </h1>
          </div>

          <div className="flex items-center gap-[10px]">
            <button
              type="button"
              onClick={() => onNavigate('01-available')}
              className="inline-flex items-center gap-[8px] bg-[#1b7a10] hover:bg-[#166b0d] text-white px-[16px] py-[8px] rounded-[10px] font-archivo font-semibold text-[14px] leading-[21px] cursor-pointer transition-colors"
            >
              <span>Gift Cards</span>
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-[8px] bg-[#95d700] hover:bg-[#86c200] text-[#0f172a] px-[16px] py-[8px] rounded-[10px] font-archivo font-semibold text-[14px] leading-[21px] cursor-pointer transition-colors"
            >
              <img src={plusIcon} alt="" className="size-[16px]" />
              <span>Add New Listing</span>
            </button>
          </div>
        </header>

        <div className="mx-auto w-full max-w-[1400px] flex flex-col gap-[24px] px-[20px] pt-[28px] pb-[56px]">
          {/* 5 KPI Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-[16px] lg:gap-[24px] w-full">
            <div className="bg-white border border-[#e5e7eb] rounded-[10px] p-[16px] h-[96px] flex flex-col justify-between">
              <span className="font-archivo text-[12px] text-[#6b7280]">Total</span>
              <div className="flex items-end justify-between">
                <div className="flex items-baseline gap-[4px]">
                  <span className="font-archivo font-bold text-[32px] leading-[32px] text-[#111827]">
                    2
                  </span>
                  <span className="font-archivo text-[11px] text-[#9ca3af]">
                    Listings/Businesses
                  </span>
                </div>
                <img src={statListings} alt="" className="size-[24px]" />
              </div>
            </div>

            <div className="bg-white border border-[#e5e7eb] rounded-[10px] p-[16px] h-[96px] flex flex-col justify-between">
              <span className="font-archivo text-[12px] text-[#6b7280]">Active</span>
              <div className="flex items-baseline gap-[4px]">
                <span className="font-archivo font-bold text-[32px] leading-[32px] text-[#6a9900]">
                  1
                </span>
                <span className="font-archivo text-[11px] text-[#9ca3af]">Published</span>
              </div>
            </div>

            <div className="bg-white border border-[#e5e7eb] rounded-[10px] p-[16px] h-[96px] flex flex-col justify-between">
              <span className="font-archivo text-[12px] text-[#6b7280]">Pending</span>
              <div className="flex items-baseline gap-[4px]">
                <span className="font-archivo font-bold text-[32px] leading-[32px] text-[#f59e0b]">
                  1
                </span>
                <span className="font-archivo text-[11px] text-[#9ca3af]">Review</span>
              </div>
            </div>

            <div className="bg-white border border-[#e5e7eb] rounded-[10px] p-[16px] h-[96px] flex flex-col justify-between">
              <span className="font-archivo text-[12px] text-[#6b7280]">Businesses</span>
              <div className="flex items-baseline gap-[4px]">
                <span className="font-archivo font-bold text-[32px] leading-[32px] text-[#111827]">
                  1
                </span>
                <span className="font-archivo text-[11px] text-[#9ca3af]">Total</span>
              </div>
            </div>

            <div className="bg-white border border-[#e5e7eb] rounded-[10px] p-[16px] h-[96px] flex flex-col justify-between">
              <span className="font-archivo text-[12px] text-[#6b7280]">Listings</span>
              <div className="flex items-baseline gap-[4px]">
                <span className="font-archivo font-bold text-[32px] leading-[32px] text-[#111827]">
                  1
                </span>
                <span className="font-archivo text-[11px] text-[#9ca3af]">Total</span>
              </div>
            </div>
          </div>

          {/* Gift Cards Quick Entry Banner */}
          <div className="bg-gradient-to-r from-[#e3f6e0] via-[#d7f1d3] to-[#c9ecc4] border border-[#35bb25]/25 rounded-[14px] p-[20px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[16px]">
            <div className="flex flex-col gap-[4px]">
              <div className="flex items-center gap-[8px]">
                <span className="bg-[#1b7a10] text-white font-archivo font-semibold text-[11px] px-[8px] py-[2px] rounded-full">
                  New
                </span>
                <h2 className="font-archivo font-semibold text-[17px] text-[#010817]">
                  Connect Nigeria Gift Cards
                </h2>
              </div>
              <p className="font-archivo text-[14px] text-[#010817]/80">
                Buy, share, or transfer gift cards to pay for services on Connect Nigeria and Quote
                Request.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('01-available')}
              className="shrink-0 bg-[#1b7a10] hover:bg-[#166b0d] text-white px-[18px] py-[10px] rounded-[10px] font-archivo font-semibold text-[14px] cursor-pointer transition-colors"
            >
              Open Gift Cards
            </button>
          </div>

          {/* Business Listings & Deals */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] w-full">
            <div className="bg-white border border-[#e5e7eb] rounded-[10px] p-[16px] flex flex-col gap-[12px]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[12px]">
                  <img src={cardBusiness} alt="" className="size-[20px]" />
                  <h3 className="font-archivo font-semibold text-[16px] text-[#111827]">
                    Business Listings
                  </h3>
                </div>
                <span className="bg-[#f0fdf4] text-[#6a9900] font-archivo font-medium text-[12px] px-[8px] py-[2px] rounded-[8px]">
                  1 listings
                </span>
              </div>
              <div>
                <span className="inline-block bg-[#95d700]/15 text-[#6a9900] font-archivo font-medium text-[11px] px-[8px] py-[2px] rounded-[8px]">
                  Active 1
                </span>
              </div>
              <p className="font-archivo text-[13px] text-[#374151] py-[4px]">Ejike Designs</p>
              <div className="flex items-center justify-between pt-[4px]">
                <span className="font-archivo text-[11px] text-[#9ca3af]">
                  Last updated 2 months ago
                </span>
                <button
                  type="button"
                  className="inline-flex items-center gap-[2px] font-archivo font-medium text-[13px] text-[#6a9900] cursor-pointer"
                >
                  <span>View All</span>
                  <img src={arrowRightSm} alt="" className="size-[14px]" />
                </button>
              </div>
            </div>

            <div className="bg-white border border-[#e5e7eb] rounded-[10px] p-[16px] flex flex-col gap-[12px]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[12px]">
                  <img src={cardDeals} alt="" className="size-[20px]" />
                  <h3 className="font-archivo font-semibold text-[16px] text-[#111827]">Deals</h3>
                </div>
                <span className="bg-[#f0fdf4] text-[#6a9900] font-archivo font-medium text-[12px] px-[8px] py-[2px] rounded-[8px]">
                  1 listings
                </span>
              </div>
              <div>
                <span className="inline-block bg-[#f59e0b]/15 text-[#f59e0b] font-archivo font-medium text-[11px] px-[8px] py-[2px] rounded-[8px]">
                  Pending 1
                </span>
              </div>
              <p className="font-archivo text-[13px] text-[#374151] py-[4px]">
                Ai Arts • Pending
              </p>
              <div className="flex items-center justify-between pt-[4px]">
                <span className="font-archivo text-[11px] text-[#9ca3af]">
                  Last updated 3 months ago
                </span>
                <button
                  type="button"
                  className="inline-flex items-center gap-[2px] font-archivo font-medium text-[13px] text-[#6a9900] cursor-pointer"
                >
                  <span>View All</span>
                  <img src={arrowRightSm} alt="" className="size-[14px]" />
                </button>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="w-full rounded-[10px] border border-[#e5e7eb] bg-white overflow-hidden">
            <div className="flex h-[56px] items-center justify-between px-[16px] border-b border-[#e5e7eb]">
              <h3 className="font-archivo font-semibold text-[16px] text-[#111827]">
                Recent Activity
              </h3>
              <button
                type="button"
                className="font-archivo font-medium text-[13px] text-[#6a9900] cursor-pointer"
              >
                View All
              </button>
            </div>
            <div className="flex items-center gap-[12px] px-[16px] py-[16px]">
              <span className="size-[8px] rounded-full bg-[#6a9900] shrink-0" />
              <p className="flex-1 font-archivo text-[14px] text-[#374151]">
                Your Business listing &apos;Ejike Designs&apos; was approved
              </p>
              <span className="font-archivo text-[12px] text-[#9ca3af] whitespace-nowrap">
                3 months ago
              </span>
            </div>
          </div>

          {/* Explore More Products From Connect Nigeria */}
          <section className="pt-[16px] flex flex-col gap-[20px]">
            <div className="flex flex-col gap-[4px]">
              <h2 className="font-archivo font-semibold text-[24px] leading-[32px] text-[#0f172a]">
                Explore More Products From Connect Nigeria
              </h2>
              <p className="font-archivo text-[16px] leading-[24px] text-[#6b7280]">
                Grow your business with our suite of tools and services
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
              {EXPLORE_PRODUCTS.map((item) => (
                <article
                  key={item.title}
                  className="bg-white border border-[#e5e7eb] rounded-[16px] p-[24px] min-h-[260px] flex flex-col justify-between"
                >
                  <div>
                    <div className="bg-[#a1d443]/10 rounded-[12px] size-[44px] flex items-center justify-center">
                      <img src={item.icon} alt="" className="size-[20px]" />
                    </div>
                    <h3 className="font-archivo font-semibold text-[22px] leading-[30px] text-[#0f172a] mt-[20px]">
                      {item.title}
                    </h3>
                    <p className="font-archivo text-[15px] leading-[26px] text-[#6b7280] mt-[10px]">
                      {item.desc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => item.target && onNavigate(item.target)}
                    className="inline-flex items-center gap-[8px] pt-[20px] font-archivo font-semibold text-[15px] text-[#6a9900] hover:text-[#1b7a10] cursor-pointer"
                  >
                    <span>{item.cta}</span>
                    <img src={arrowRight} alt="" className="size-[16px]" />
                  </button>
                </article>
              ))}
            </div>
          </section>

          {/* Mobile App Banner */}
          <section className="relative overflow-hidden bg-[#74c000] rounded-[32px] p-[32px] md:p-[56px] mt-[16px]">
            <div className="pointer-events-none absolute right-[-60px] top-[-64px] size-[256px] rounded-full bg-[#8ce800]/30" />
            <div className="pointer-events-none absolute left-[28%] bottom-[-120px] size-[320px] rounded-full bg-[#8ce800]/30" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-[32px]">
              <div className="flex flex-col items-start max-w-[580px]">
                <div className="flex items-center gap-[8px]">
                  <img src={mobileIcon} alt="" className="size-[20px]" />
                  <span className="font-archivo font-semibold text-[14px] tracking-[0.7px] uppercase text-white">
                    Mobile App
                  </span>
                </div>
                <h2 className="font-archivo font-bold text-[38px] md:text-[52px] leading-[1.04] tracking-[-1.2px] text-white mt-[18px]">
                  Get Quotes On The Go With Connect Nigeria
                </h2>
                <div className="bg-[#e25c24] h-[3.5px] w-[96px] mt-[24px]" />
                <p className="font-archivo text-[18px] leading-[28px] text-white/90 mt-[24px]">
                  Need a service? Post your request and receive competitive quotes from trusted
                  vendors all from your phone. Download the Connect Nigeria Quote Request app today.
                </p>
                <div className="flex flex-wrap gap-[16px] mt-[32px]">
                  <img
                    src={appStoreImg}
                    alt="Download on the App Store"
                    className="h-[53px] w-auto object-contain"
                  />
                  <img
                    src={googlePlayImg}
                    alt="Get it on Google Play"
                    className="h-[53px] w-auto object-contain"
                  />
                </div>
              </div>

              <div className="w-full max-w-[380px] shrink-0">
                <img
                  src={mobilePreviewImg}
                  alt="Connect Nigeria mobile app preview"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
