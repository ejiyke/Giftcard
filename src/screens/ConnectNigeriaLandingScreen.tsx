import { useState } from 'react';
import arrowRightGreen from '../assets/landing/arrow-right-green.svg';
import arrowRight from '../assets/landing/arrow-right.svg';
import calendarIcon from '../assets/landing/calendar.svg';
import chevronDownLg from '../assets/landing/chevron-down-lg.svg';
import chevronDown from '../assets/landing/chevron-down.svg';
import cnLogoFooter from '../assets/landing/cn-logo-footer.png';
import cnLogoHeader from '../assets/landing/cn-logo-header.png';
import doubleDecemberBanner from '../assets/landing/double-december-banner.png';
import exploreBusiness from '../assets/landing/explore-business.png';
import exploreCars from '../assets/landing/explore-cars.png';
import exploreDeals from '../assets/landing/explore-deals.png';
import exploreEvents from '../assets/landing/explore-events.png';
import exploreJobs from '../assets/landing/explore-jobs.png';
import exploreQuote from '../assets/landing/explore-quote.png';
import exploreRealEstate from '../assets/landing/explore-realestate.png';
import heroDiscover from '../assets/landing/hero-discover.svg';
import heroJobs from '../assets/landing/hero-jobs.svg';
import heroPromote from '../assets/landing/hero-promote.svg';
import heroQuotes from '../assets/landing/hero-quotes.svg';
import mapPinIcon from '../assets/landing/map-pin.svg';
import searchIcon from '../assets/landing/search-icon.svg';
import socialFacebook from '../assets/landing/social-facebook.svg';
import socialInstagram from '../assets/landing/social-instagram.svg';
import socialLinkedin from '../assets/landing/social-linkedin.svg';
import socialTwitter from '../assets/landing/social-twitter.svg';
import tagPriceIcon from '../assets/landing/tag-price.svg';
import userIcon from '../assets/landing/user-icon.svg';
import article1Img from '../assets/products/article-1.jpg';
import article2Img from '../assets/products/article-2.jpg';
import article3Img from '../assets/products/article-3.jpg';
import article4Img from '../assets/products/article-4.png';
import bizJimolux from '../assets/products/biz-jimolux.jpg';
import bizJohnjoy from '../assets/products/biz-johnjoy.jpg';
import bizRainbow from '../assets/products/biz-rainbow.png';
import bizSouthcity from '../assets/products/biz-southcity.png';
import eventMegaClima from '../assets/products/event-mega-clima.png';
import eventMegaHoreca from '../assets/products/event-mega-horeca.png';
import eventMmc from '../assets/products/event-mmc.jpg';
import eventStemCamp from '../assets/products/event-stem-camp.jpg';
import { formatNaira } from '../data/giftCards';
import { HOW_TO_GUIDES, type HowToGuide } from '../data/doubleDecember';
import { CN_PRODUCTS, type CNProduct } from '../data/products';
import type { ScreenId } from '../types/giftCard';

interface ConnectNigeriaLandingScreenProps {
  activeGiftCardCount: number;
  onNavigate: (screen: ScreenId) => void;
  onSelectProduct: (product: CNProduct) => void;
  onOpenGuide?: (category: HowToGuide['id']) => void;
}

const FEATURED_EVENTS = [
  {
    category: 'Entertainment',
    title: 'December Stem Camp Experience 2026',
    location: 'The MakerSpace, Lekki Phase I, Eti Osa',
    date: '2026-12-14',
    price: 'Free',
    image: eventStemCamp,
  },
  {
    category: 'Business Event',
    title: 'Mega Clima Nigeria 2027',
    location: 'Landmark Event Centre, Victoria Island, Eti Osa',
    date: '2027-07-06',
    price: 'Free',
    image: eventMegaClima,
  },
  {
    category: 'Business Event',
    title: 'Mega HORECA Nigeria 2027',
    location: 'Landmark Event Centre, Victoria Island, Eti Osa',
    date: '2027-02-02',
    price: 'Free',
    image: eventMegaHoreca,
  },
  {
    category: 'Business Event',
    title: 'Mentor-Matchup Challenge (MMC) 8.0',
    location: 'The Landmark Centre, 3&4 Water Corporation, Oniru',
    date: '2026-12-04',
    price: '₦273,574,000',
    image: eventMmc,
  },
];

const FEATURED_BUSINESSES = [
  {
    category: 'Printing',
    name: 'Rainbow Kreative Prints',
    location: '34, Olufemi Road, Surulere, Lagos',
    reviews: 12,
    summary:
      'Whether corporate stationery or large-format banners, we deliver crisp commercial prints nationwide.',
    image: bizRainbow,
  },
  {
    category: 'Construction',
    name: 'Jimolux Aluminium Products Enterprises',
    location: 'Alaba International Market, Ojo, Lagos',
    reviews: 18,
    summary:
      'JIMOLUX ALUMINIUM PRODUCTS ENTERPRISES is a trusted supplier of architectural aluminium profiles.',
    image: bizJimolux,
  },
  {
    category: 'Manufacturing',
    name: 'Johnjoy Chemicals Limited',
    location: '198, Ikorodu Road, Palmgrove, Lagos',
    reviews: 9,
    summary:
      'JOHNJOY CHEMICALS LIMITED supplies industrial raw materials and specialty chemicals across West Africa.',
    image: bizJohnjoy,
  },
  {
    category: 'Real Estate',
    name: 'SouthCity Property Limited',
    location: 'Victoria Island, Eti-Osa, Lagos',
    reviews: 15,
    summary:
      'SouthCity Property Limited is a premier real estate development and property advisory firm in Lagos.',
    image: bizSouthcity,
  },
];

const LATEST_ARTICLES = [
  {
    title: 'A New Department, A New Career Direction: Should You Make the Move?',
    excerpt:
      'Moving to another department within the same organisation can create new career opportunities, but professionals should understand the responsibilities and long-term implications...',
    image: article1Img,
  },
  {
    title: 'Designing a Personal Dashboard for Health, Work, and Life Goals',
    excerpt:
      'Have you ever reached the end of a busy week and struggled to remember what you actually accomplished? You attended meetings, responded to messages, and handled responsibilities...',
    image: article2Img,
  },
  {
    title: '20 Christmas Gift Ideas Under ₦50,000',
    excerpt:
      'From digital Connect Nigeria Gift Cards to thoughtful hampers and local experiences, discover practical gift ideas that fit your December budget across Nigeria...',
    image: article3Img,
  },
  {
    title: 'Where to Buy Christmas Hampers in Nigeria',
    excerpt:
      'From grocery baskets to custom gift boxes, several Nigerian businesses offer curated hampers for family, friends, and corporate clients nationwide...',
    image: article4Img,
  },
];

export function ConnectNigeriaLandingScreen({
  activeGiftCardCount,
  onNavigate,
  onSelectProduct,
  onOpenGuide,
}: ConnectNigeriaLandingScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [discoverOpen, setDiscoverOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [showPwaBar, setShowPwaBar] = useState(true);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');

  const filteredDeals = CN_PRODUCTS.filter((p) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.vendor.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  const scrollToSection = (id: string) => {
    setDiscoverOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#0f172a] font-archivo flex flex-col">
      {/* Top Navbar (Figma node 26939:1666) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#e5e7eb]/70">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-[20px] pt-[12px] pb-[10px]">
          <button
            type="button"
            onClick={() => onNavigate('23-cn-landing')}
            className="h-[40px] w-[140px] shrink-0 cursor-pointer"
            aria-label="Connect Nigeria Home"
          >
            <img
              src={cnLogoHeader}
              alt="ConnectNigeria Logo"
              className="h-full w-full object-contain"
            />
          </button>

          <nav className="hidden xl:flex items-center gap-[22px] text-[15px] font-medium text-[#0f1729]">
            <button
              type="button"
              onClick={() => onNavigate('25-double-december')}
              className="flex items-center gap-[6px] font-semibold text-[#00882a] hover:underline cursor-pointer"
            >
              <span>Double December</span>
              <span className="rounded-full bg-[#dc2626] px-[7px] py-[1px] text-[10px] font-bold uppercase text-white">
                SALE
              </span>
            </button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setDiscoverOpen((v) => !v)}
                className="flex items-center gap-[4px] hover:text-[#00882a] transition-colors cursor-pointer"
              >
                <span>Discover</span>
                <img src={chevronDown} alt="" width={16} height={16} className="shrink-0" />
              </button>
              {discoverOpen && (
                <div className="absolute left-0 top-[34px] z-50 w-[220px] rounded-[12px] border border-[#e5e7eb] bg-white p-[8px] shadow-xl flex flex-col gap-[2px]">
                  <button
                    type="button"
                    onClick={() => {
                      setDiscoverOpen(false);
                      onNavigate('01-available');
                    }}
                    className="flex items-center justify-between rounded-[8px] px-[12px] py-[8px] text-left text-[14px] font-semibold text-[#00882a] hover:bg-[#f2fce2] cursor-pointer"
                  >
                    <span>Gift Cards</span>
                    <span className="rounded-full bg-[#1b7a10] px-[7px] py-[1px] text-[11px] text-white">
                      New
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('cn-featured-deals')}
                    className="rounded-[8px] px-[12px] py-[8px] text-left text-[14px] text-[#0f1729] hover:bg-[#f4f7f1] cursor-pointer"
                  >
                    Featured Deals
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('cn-featured-businesses')}
                    className="rounded-[8px] px-[12px] py-[8px] text-left text-[14px] text-[#0f1729] hover:bg-[#f4f7f1] cursor-pointer"
                  >
                    Businesses
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('cn-featured-events')}
                    className="rounded-[8px] px-[12px] py-[8px] text-left text-[14px] text-[#0f1729] hover:bg-[#f4f7f1] cursor-pointer"
                  >
                    Events
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('cn-explore-more')}
                    className="rounded-[8px] px-[12px] py-[8px] text-left text-[14px] text-[#0f1729] hover:bg-[#f4f7f1] cursor-pointer"
                  >
                    Real Estate & Cars
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('cn-latest-articles')}
              className="hover:text-[#00882a] transition-colors cursor-pointer"
            >
              Articles
            </button>
            <button
              type="button"
              onClick={() => onNavigate('27-advertise')}
              className="hover:text-[#00882a] transition-colors cursor-pointer"
            >
              Advertise
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cn-featured-events')}
              className="hover:text-[#00882a] transition-colors cursor-pointer"
            >
              Business Mixer
            </button>
            <button
              type="button"
              onClick={() =>
                onSelectProduct(
                  CN_PRODUCTS.find((p) => p.slug === 'club-connect-starter-membership') ||
                    CN_PRODUCTS[2]
                )
              }
              className="hover:text-[#00882a] transition-colors cursor-pointer"
            >
              Club Connect
            </button>
            <button
              type="button"
              onClick={() => onNavigate('01-available')}
              className="text-[#00882a] font-semibold hover:underline transition-colors cursor-pointer"
            >
              Gift Cards
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cn-latest-articles')}
              className="hover:text-[#00882a] transition-colors cursor-pointer"
            >
              Newsletter
            </button>
            <button
              type="button"
              onClick={() =>
                onSelectProduct(
                  CN_PRODUCTS.find((p) => p.slug === 'quote-request-service') || CN_PRODUCTS[4]
                )
              }
              className="flex items-center gap-[5px] hover:text-[#00882a] transition-colors cursor-pointer"
            >
              <span>Quote Request</span>
              <span className="rounded-full bg-[#1b7a10] px-[6px] py-[1px] text-[10px] font-bold uppercase text-white">
                NEW
              </span>
            </button>
          </nav>

          <div className="flex items-center gap-[12px]">
            <button
              type="button"
              onClick={() => onNavigate('01-available')}
              className="bg-[#95d700] hover:bg-[#86c200] h-[40px] px-[24px] rounded-[6px] font-bold text-[14px] text-[#0f172a] transition-colors cursor-pointer whitespace-nowrap"
            >
              List Now
            </button>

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
                      onNavigate('12-checkout-enter');
                    }}
                    className="rounded-[8px] px-[12px] py-[9px] text-left text-[14px] font-medium text-[#0f1729] hover:bg-[#f4f7f1] cursor-pointer"
                  >
                    Redeem Gift Card
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section (Figma node 26939:1295) */}
      <section className="relative overflow-hidden bg-[#f4f7f1] pt-[56px] pb-[64px]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[224px] bg-gradient-to-b from-white/80 to-transparent" />
        <div className="pointer-events-none absolute -left-[96px] top-[96px] size-[224px] rounded-full bg-[#95d700]/10 blur-[64px]" />
        <div className="pointer-events-none absolute -right-[40px] top-0 size-[288px] rounded-full bg-[#40673f]/10 blur-[64px]" />
        <div className="pointer-events-none absolute left-1/2 top-[100px] -translate-x-1/2 size-[720px] rounded-full bg-[#95d700]/5 blur-[64px]" />

        <div className="relative mx-auto max-w-[1088px] px-[24px] flex flex-col items-center gap-[32px]">
          <div className="flex flex-col items-center text-center max-w-[768px]">
            <button
              type="button"
              onClick={() => onNavigate('25-double-december')}
              className="mb-[18px] inline-flex items-center gap-[8px] rounded-full border border-[#cde8c8] bg-white px-[16px] py-[6px] text-[13px] font-medium text-[#191c1c] shadow-xs hover:border-[#1b7a10] transition-colors cursor-pointer"
            >
              <span>Season’s greetings from ConnectNigeria</span>
              <span className="rounded-full bg-[#eef8ec] px-[8px] py-[1px] font-bold text-[#00882a]">
                16 days to Christmas
              </span>
            </button>
            <h1 className="font-extrabold text-[44px] sm:text-[60px] lg:text-[72px] leading-[0.95] tracking-[-0.04em] text-[#191c1c]">
              What do you{' '}
              <span className="italic text-[#00882a]">need</span>
              <br />
              today?
            </h1>
            <p className="mt-[20px] text-[17px] sm:text-[20px] leading-[28px] text-[#3f4a3c]">
              Find services, get quotes, hire professionals, or grow your business across Nigeria.
            </p>
          </div>

          {/* Search Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              scrollToSection('cn-featured-deals');
            }}
            className="w-full max-w-[896px] bg-white border border-[#191c1c]/80 rounded-[16px] p-[8px] shadow-[0px_25px_25px_rgba(0,0,0,0.14)] flex flex-col sm:flex-row items-stretch sm:items-center gap-[8px]"
          >
            <div className="flex flex-1 items-center gap-[12px] px-[16px] py-[12px] sm:border-r border-[#becab9]/40">
              <img src={searchIcon} alt="" width={20} height={20} className="shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="What are you looking for?"
                className="w-full bg-transparent text-[16px] text-[#191c1c] placeholder:text-[#6b7280] outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-[#95d700] hover:bg-[#86c200] h-[56px] min-w-[136px] px-[40px] rounded-[12px] font-bold text-[16px] text-[#0f172a] transition-colors cursor-pointer shrink-0"
            >
              Search
            </button>
          </form>

          {/* 4 Quick Action Cards */}
          <div className="w-full pt-[16px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
            <button
              type="button"
              onClick={() =>
                onSelectProduct(
                  CN_PRODUCTS.find((p) => p.slug === 'quote-request-service') || CN_PRODUCTS[4]
                )
              }
              className="bg-white border border-white/60 border-b-4 border-b-[#e5e7eb] rounded-[16px] p-[24px] min-h-[220px] text-left flex flex-col items-start shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="size-[48px] rounded-[8px] bg-[#006e21]/10 flex items-center justify-center shrink-0">
                <img src={heroQuotes} alt="" width={20} height={20} />
              </div>
              <h2 className="mt-[28px] font-bold text-[18px] leading-[28px] text-[#191c1c]">
                Get Quotes
              </h2>
              <p className="mt-[8px] text-[14px] leading-[22px] text-[#3f4a3c]">
                Compare pricing from confirmed local vendors.
              </p>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('cn-explore-more')}
              className="bg-white border border-white/60 border-b-4 border-b-[#e5e7eb] rounded-[16px] p-[24px] min-h-[220px] text-left flex flex-col items-start shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="size-[48px] rounded-[8px] bg-[#40673f]/10 flex items-center justify-center shrink-0">
                <img src={heroJobs} alt="" width={20} height={20} />
              </div>
              <h2 className="mt-[28px] font-bold text-[18px] leading-[28px] text-[#191c1c]">
                Find Jobs
              </h2>
              <p className="mt-[8px] text-[14px] leading-[22px] text-[#3f4a3c]">
                Explore professional opportunities nationwide.
              </p>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('cn-featured-businesses')}
              className="bg-white border border-white/60 border-b-4 border-b-[#e5e7eb] rounded-[16px] p-[24px] min-h-[220px] text-left flex flex-col items-start shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="size-[48px] rounded-[8px] bg-[#ee6895]/10 flex items-center justify-center shrink-0">
                <img src={heroDiscover} alt="" width={20} height={20} />
              </div>
              <h2 className="mt-[28px] font-bold text-[18px] leading-[28px] text-[#191c1c]">
                Discover Business
              </h2>
              <p className="mt-[8px] text-[14px] leading-[22px] text-[#3f4a3c]">
                Explore new business opportunities for your home or workplace.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('01-available')}
              className="bg-white border border-white/60 border-b-4 border-b-[#e5e7eb] rounded-[16px] p-[24px] min-h-[220px] text-left flex flex-col items-start shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="size-[48px] rounded-[8px] bg-[#71dd77]/20 flex items-center justify-center shrink-0">
                <img src={heroPromote} alt="" width={20} height={20} />
              </div>
              <h2 className="mt-[28px] font-bold text-[18px] leading-[28px] text-[#191c1c]">
                Promote Business
              </h2>
              <p className="mt-[8px] text-[14px] leading-[22px] text-[#3f4a3c]">
                Scale your reach with premium ad tools & Gift Cards.
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* Double December Promotional Banner (Figma node 26939:1517) */}
      <section className="mx-auto w-full max-w-[1400px] px-[20px] pt-[48px]">
        <button
          type="button"
          onClick={() => onNavigate('25-double-december')}
          className="mx-auto block w-full max-w-[1296px] overflow-hidden rounded-[20px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] hover:opacity-95 transition-opacity cursor-pointer"
          aria-label="Double December. Buy any Connect Nigeria product or service from December 1 to 31 and get double. Use it or gift it."
        >
          <img
            src={doubleDecemberBanner}
            alt="Double December — Buy any Connect Nigeria product or service from 1 to 31 December and we double it. Use it or gift it."
            className="w-full h-auto object-cover block"
          />
        </button>
      </section>

      {/* Explore more from CN (Figma node 26939:1493) */}
      <section id="cn-explore-more" className="mx-auto w-full max-w-[1440px] px-[20px] lg:px-[32px] py-[56px]">
        <div className="flex flex-col items-center text-center">
          <p className="font-semibold text-[14px] leading-[21px] tracking-[3.08px] uppercase text-[#00882a]">
            Explore more
          </p>
          <h2 className="mt-[8px] font-black text-[36px] sm:text-[48px] leading-[48px] tracking-[-1.92px] text-[#191c1c]">
            Explore more from CN
          </h2>
        </div>

        <div className="mt-[28px] grid grid-cols-1 lg:grid-cols-2 gap-[16px]">
          {/* Full-width Quote Request Card */}
          <button
            type="button"
            onClick={() =>
              onSelectProduct(
                CN_PRODUCTS.find((p) => p.slug === 'quote-request-service') || CN_PRODUCTS[4]
              )
            }
            className="lg:col-span-2 bg-[#16a34a] rounded-[24px] overflow-hidden shadow-[0px_1px_2px_rgba(0,0,0,0.06),0px_4px_4px_rgba(0,0,0,0.18)] grid grid-cols-1 md:grid-cols-2 min-h-[240px] text-left group cursor-pointer"
          >
            <div className="p-[28px] sm:px-[32px] flex flex-col justify-between gap-[20px]">
              <div>
                <h3 className="font-bold text-[20px] leading-[28px] text-white">Quote Request</h3>
                <p className="mt-[8px] text-[14px] leading-[24px] text-white/95">
                  Send your project requirements and get tailored proposals from experts.
                </p>
              </div>
              <span className="inline-flex w-fit items-center justify-center bg-white px-[24px] h-[40px] rounded-full font-bold text-[16px] text-[#111827] shadow-sm group-hover:scale-[1.02] transition-transform">
                Start Request
              </span>
            </div>
            <div className="h-[200px] md:h-[240px] w-full overflow-hidden">
              <img
                src={exploreQuote}
                alt="Quote Request"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </button>

          {/* 6 Split Category Cards */}
          {[
            {
              title: 'Business Directory',
              desc: 'Find and connect with local businesses in your community.',
              cta: 'View Listings',
              bg: 'bg-[#1e3a5f]',
              text: 'text-white',
              ctaText: 'text-[#1e3a5f]',
              image: exploreBusiness,
              onClick: () => scrollToSection('cn-featured-businesses'),
            },
            {
              title: 'Real Estate',
              desc: 'Find your perfect home or investment property',
              cta: 'View Listings',
              bg: 'bg-[#bbf7d0]',
              text: 'text-[#18181b]',
              ctaText: 'text-[#166534]',
              image: exploreRealEstate,
              onClick: () => scrollToSection('cn-featured-deals'),
            },
            {
              title: 'Cars',
              desc: 'Browse new and used cars for sale in your area.',
              cta: 'View Listings',
              bg: 'bg-[#e5e7eb]',
              text: 'text-black',
              ctaText: 'text-[#111827]',
              image: exploreCars,
              onClick: () => scrollToSection('cn-featured-deals'),
            },
            {
              title: 'Jobs',
              desc: 'Find your next role',
              cta: 'View Jobs',
              bg: 'bg-[#3b82f6]',
              text: 'text-white',
              ctaText: 'text-[#3b82f6]',
              image: exploreJobs,
              onClick: () => scrollToSection('cn-latest-articles'),
            },
            {
              title: 'Events',
              desc: 'Discover local events, workshops & conferences near you.',
              cta: 'View Events',
              bg: 'bg-[#facc15]',
              text: 'text-[#111827]',
              ctaText: 'text-[#111827]',
              image: exploreEvents,
              onClick: () => scrollToSection('cn-featured-events'),
            },
            {
              title: 'Deals',
              desc: 'Discover the best local deals',
              cta: 'View Deals',
              bg: 'bg-[#f59e0b]',
              text: 'text-[#111827]',
              ctaText: 'text-[#f59e0b]',
              image: exploreDeals,
              onClick: () => scrollToSection('cn-featured-deals'),
            },
          ].map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={card.onClick}
              className={`${card.bg} rounded-[24px] overflow-hidden shadow-[0px_1px_2px_rgba(0,0,0,0.06),0px_4px_4px_rgba(0,0,0,0.18)] grid grid-cols-2 min-h-[240px] text-left group cursor-pointer`}
            >
              <div className="p-[24px] sm:px-[32px] sm:py-[28px] flex flex-col justify-between gap-[16px]">
                <div>
                  <h3 className={`font-bold text-[20px] leading-[28px] ${card.text}`}>
                    {card.title}
                  </h3>
                  <p className={`mt-[8px] text-[14px] leading-[22px] ${card.text} opacity-90`}>
                    {card.desc}
                  </p>
                </div>
                <span
                  className={`inline-flex w-fit items-center justify-center bg-white px-[20px] sm:px-[24px] h-[40px] rounded-full font-bold text-[15px] ${card.ctaText} shadow-sm group-hover:scale-[1.02] transition-transform whitespace-nowrap`}
                >
                  {card.cta}
                </span>
              </div>
              <div className="h-full min-h-[240px] w-full overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Events (Figma node 26939:486) */}
      <section id="cn-featured-events" className="bg-[#f1f5f9]/40 py-[64px]">
        <div className="mx-auto max-w-[1400px] px-[20px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[16px]">
            <div>
              <h2 className="font-bold text-[32px] sm:text-[36px] leading-[40px] text-black">
                Featured Events
              </h2>
              <p className="mt-[12px] text-[18px] leading-[28px] text-[#64748b]">
                Discover upcoming events and opportunities across Nigeria.
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToSection('cn-featured-deals')}
              className="inline-flex items-center gap-[8px] px-[16px] py-[8px] rounded-[6px] font-medium text-[14px] text-black hover:bg-white transition-colors cursor-pointer w-fit"
            >
              <span>View all events</span>
              <img src={arrowRight} alt="" width={16} height={16} />
            </button>
          </div>

          <div className="mt-[40px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px]">
            {FEATURED_EVENTS.map((ev) => (
              <div
                key={ev.title}
                className="bg-white border border-[#e6e9e8] rounded-[12px] overflow-hidden shadow-[0px_1px_2px_rgba(0,0,0,0.04),0px_8px_24px_rgba(0,0,0,0.04)] flex flex-col"
              >
                <div className="relative h-[220px] w-full overflow-hidden bg-[#f1f5f9]">
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-[12px] top-[12px] rounded-full bg-white/95 px-[10px] py-[3px] text-[12px] font-medium text-black shadow-xs">
                    {ev.category}
                  </span>
                </div>
                <div className="p-[16px] flex flex-col flex-1 gap-[10px]">
                  <h3 className="font-semibold text-[18px] leading-[26px] text-[#0f1729] line-clamp-2">
                    {ev.title}
                  </h3>
                  <div className="flex items-center gap-[6px] text-[14px] text-[#64748b]">
                    <img src={mapPinIcon} alt="" width={14} height={14} className="shrink-0" />
                    <span className="truncate">{ev.location}</span>
                  </div>
                  <div className="flex items-center gap-[6px] text-[14px] text-[#64748b]">
                    <img src={calendarIcon} alt="" width={14} height={14} className="shrink-0" />
                    <span>{ev.date}</span>
                  </div>
                  <p className="font-medium text-[14px] text-[#00882a]">{ev.price}</p>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(CN_PRODUCTS[0])}
                    className="mt-auto bg-[#8de31a] hover:bg-[#7fd014] h-[40px] w-full rounded-[6px] font-semibold text-[14px] text-black transition-colors cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Businesses (Figma node 26939:1083) */}
      <section id="cn-featured-businesses" className="py-[64px]">
        <div className="mx-auto max-w-[1400px] px-[20px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[16px]">
            <div>
              <h2 className="font-bold text-[32px] sm:text-[36px] leading-[40px] text-black">
                Featured Businesses
              </h2>
              <p className="mt-[12px] text-[18px] leading-[28px] text-[#64748b]">
                Connect with top businesses across various industries in Nigeria.
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToSection('cn-featured-deals')}
              className="inline-flex items-center gap-[8px] px-[16px] py-[8px] rounded-[6px] font-medium text-[14px] text-black hover:bg-[#f4f7f1] transition-colors cursor-pointer w-fit"
            >
              <span>View all businesses</span>
              <img src={arrowRight} alt="" width={16} height={16} />
            </button>
          </div>

          <div className="mt-[40px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px]">
            {FEATURED_BUSINESSES.map((biz) => (
              <div
                key={biz.name}
                className="bg-white border border-[#e6e9e8] rounded-[12px] overflow-hidden shadow-[0px_1px_2px_rgba(0,0,0,0.04),0px_8px_24px_rgba(0,0,0,0.04)] flex flex-col"
              >
                <div className="h-[196px] w-full overflow-hidden bg-[#f1f5f9]">
                  <img
                    src={biz.image}
                    alt={biz.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-[18px] flex flex-col flex-1 gap-[10px]">
                  <div className="flex items-center justify-between gap-[8px]">
                    <span className="rounded-full bg-[#f2fce2] px-[10px] py-[2px] text-[12px] font-medium text-[#00882a]">
                      {biz.category}
                    </span>
                    <span className="rounded-full bg-[#f2fce2] border border-[#95d700]/30 px-[10px] py-[2px] text-[11px] font-semibold text-[#00882a]">
                      OPEN
                    </span>
                  </div>
                  <h3 className="font-semibold text-[18px] leading-[24px] text-[#0f1729] line-clamp-2">
                    {biz.name}
                  </h3>
                  <div className="flex items-center gap-[6px] text-[13px] text-[#64748b]">
                    <img src={mapPinIcon} alt="" width={14} height={14} className="shrink-0" />
                    <span className="truncate">{biz.location}</span>
                  </div>
                  <p className="text-[13px] text-[#64748b] line-clamp-2">{biz.summary}</p>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(CN_PRODUCTS[1])}
                    className="mt-auto bg-[#8de31a] hover:bg-[#7fd014] h-[40px] w-full rounded-[6px] font-semibold text-[14px] text-black transition-colors cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Deals — Wired to Product Detail Page & Purchase/Gifting Flow (Figma node 26939:1129) */}
      <section id="cn-featured-deals" className="bg-[#f1f5f9]/40 py-[64px]">
        <div className="mx-auto max-w-[1400px] px-[20px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[16px]">
            <div>
              <h2 className="font-bold text-[32px] sm:text-[36px] leading-[40px] text-black">
                Featured Deals
              </h2>
              <p className="mt-[12px] text-[18px] leading-[28px] text-[#64748b]">
                Discover amazing deals and offers across Nigeria — buy for yourself or gift to another user.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('26-deals-directory')}
              className="inline-flex items-center gap-[8px] px-[16px] py-[8px] rounded-[6px] font-medium text-[14px] text-black hover:bg-white transition-colors cursor-pointer w-fit"
            >
              <span>View all deals</span>
              <img src={arrowRight} alt="" width={16} height={16} />
            </button>
          </div>

          <div className="mt-[40px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px]">
            {filteredDeals.slice(0, 4).map((deal) => (
              <div
                key={deal.slug}
                className="bg-white border border-[#e6e9e8] rounded-[12px] overflow-hidden shadow-[0px_1px_2px_rgba(0,0,0,0.04),0px_8px_24px_rgba(0,0,0,0.04)] flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(deal)}
                  className="relative h-[220px] w-full overflow-hidden bg-[#f1f5f9] text-left cursor-pointer group"
                >
                  <img
                    src={deal.image}
                    alt={deal.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-x-[12px] top-[12px] flex items-center justify-between gap-[8px]">
                    <span className="rounded-full bg-white/95 px-[10px] py-[3px] text-[12px] font-medium text-black shadow-xs">
                      {deal.category}
                    </span>
                    <span className="rounded-full bg-[#d7f1d3]/95 px-[9px] py-[2px] text-[11px] font-semibold text-[#1b7a10] shadow-xs">
                      Gift Card Eligible
                    </span>
                  </div>
                </button>
                <div className="p-[16px] flex flex-col flex-1 gap-[10px]">
                  <h3 className="font-semibold text-[18px] leading-[26px] text-[#0f1729] line-clamp-2">
                    {deal.title}
                  </h3>
                  <div className="flex items-center gap-[6px] text-[14px] text-[#64748b]">
                    <img src={mapPinIcon} alt="" width={14} height={14} className="shrink-0" />
                    <span className="truncate">{deal.location}</span>
                  </div>
                  <div className="flex items-center gap-[6px] text-[15px] font-semibold text-[#00882a]">
                    <img src={tagPriceIcon} alt="" width={14} height={14} className="shrink-0" />
                    <span>
                      {formatNaira(deal.price)}
                      {deal.priceSuffix || ''}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(deal)}
                    className="mt-auto bg-[#8de31a] hover:bg-[#7fd014] h-[40px] w-full rounded-[6px] font-semibold text-[14px] text-black transition-colors cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW-TO GUIDES Section (from cn-staging.vercel.app) */}
      <section className="mx-auto w-full max-w-[1400px] px-[20px] py-[64px]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[16px]">
          <div>
            <p className="font-semibold text-[13px] tracking-[2.4px] uppercase text-[#00882a]">
              HOW-TO GUIDES
            </p>
            <h2 className="mt-[6px] font-extrabold text-[32px] sm:text-[36px] leading-[40px] text-[#191c1c]">
              Learn to list, step by step
            </h2>
            <p className="mt-[8px] text-[16px] text-[#64748b]">
              Use simple guides to learn how to use Connect Nigeria and publish with confidence.
            </p>
          </div>
          <button
            type="button"
            onClick={() => (onOpenGuide ? onOpenGuide('deals') : onNavigate('28-how-to-list'))}
            className="bg-[#1b7a10] hover:bg-[#166b0d] text-white px-[20px] py-[10px] rounded-[10px] font-semibold text-[14px] transition-colors cursor-pointer w-fit"
          >
            Start Guide
          </button>
        </div>

        <div className="mt-[32px] grid grid-cols-1 md:grid-cols-3 gap-[20px]">
          {HOW_TO_GUIDES.map((g) => (
            <div
              key={g.id}
              className="bg-white border border-[#e5e7eb] rounded-[16px] p-[24px] flex flex-col gap-[12px] shadow-xs hover:border-[#1b7a10] transition-colors"
            >
              <div className="flex items-center justify-between text-[12px] font-bold">
                <span className="rounded-full bg-[#eef8ec] px-[10px] py-[2px] text-[#1b7a10]">
                  {g.categoryLabel}
                </span>
                <span className="text-[#64748b]">{g.stepsCount} steps</span>
              </div>
              <h3 className="font-bold text-[19px] leading-snug text-[#010817]">{g.title}</h3>
              <p className="text-[14px] text-[#475467] leading-relaxed">{g.summary}</p>
              <p className="text-[12px] text-[#64748b]">
                <span className="font-semibold text-[#010817]">{g.stagesCount} form stages:</span>{' '}
                {g.stages.join(', ')}
              </p>
              <button
                type="button"
                onClick={() => (onOpenGuide ? onOpenGuide(g.id) : onNavigate('28-how-to-list'))}
                className="mt-auto pt-[6px] text-left font-bold text-[14px] text-[#00882a] hover:underline cursor-pointer"
              >
                Read guide →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Articles (Figma node 26939:1288) */}
      <section id="cn-latest-articles" className="py-[72px]">
        <div className="mx-auto max-w-[1320px] px-[24px]">
          <div className="flex items-center justify-between gap-[16px]">
            <h2 className="font-extrabold text-[32px] sm:text-[36px] leading-[40px] tracking-[-1.44px] text-[#191c1c]">
              Latest articles
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('01-available')}
              className="inline-flex items-center gap-[6px] font-bold text-[16px] text-[#006e21] hover:underline cursor-pointer"
            >
              <span>See All Articles</span>
              <img src={arrowRightGreen} alt="" width={16} height={16} />
            </button>
          </div>

          <div className="mt-[40px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px]">
            {LATEST_ARTICLES.map((art) => (
              <article
                key={art.title}
                className="bg-white border border-[#becaa9]/25 rounded-[16px] overflow-hidden shadow-xs flex flex-col"
              >
                <div className="h-[196px] w-full overflow-hidden bg-[#f3f4f6]">
                  <img
                    src={art.image}
                    alt={art.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-[20px] flex flex-col flex-1 gap-[10px]">
                  <h3 className="font-bold text-[18px] leading-[25px] text-[#191c1c] line-clamp-2">
                    {art.title}
                  </h3>
                  <p className="text-[14px] leading-[20px] text-[#3f4a3c] line-clamp-3">
                    {art.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('01-available')}
                    className="mt-auto bg-[#95d700] hover:bg-[#86c200] h-[44px] w-full rounded-[8px] font-bold text-[15px] text-[#0f172a] transition-colors cursor-pointer"
                  >
                    Read More
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Grow your business CTA Banner (Figma node 26939:1494) */}
      <section id="cn-grow-cta" className="px-[20px] lg:px-[32px] py-[48px]">
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-[#006e21] px-[24px] sm:px-[48px] lg:px-[80px] py-[64px] lg:py-[80px] text-center">
          <div className="pointer-events-none absolute -right-[60px] -top-[100px] size-[256px] rounded-full bg-white/5" />
          <div className="pointer-events-none absolute -left-[70px] -bottom-[80px] size-[192px] rounded-full bg-white/5" />

          <div className="relative mx-auto max-w-[900px] flex flex-col items-center">
            <h2 className="font-extrabold text-[36px] sm:text-[48px] lg:text-[60px] leading-[1.05] text-white">
              Grow your business with
              <br />
              Connect Nigeria
            </h2>
            <p className="mt-[24px] max-w-[672px] text-[17px] sm:text-[18px] leading-[27px] text-white/80">
              Join thousands of confirmed businesses and start reaching millions of customers across
              the nation.
            </p>
            <div className="mt-[32px] flex flex-col sm:flex-row items-center justify-center gap-[16px] sm:gap-[24px] w-full">
              <button
                type="button"
                onClick={() => onNavigate('00-dashboard')}
                className="bg-[#e6e6e6] hover:bg-white h-[48px] w-full sm:w-[292px] rounded-[12px] font-bold text-[14px] text-[#6a9900] shadow-xl transition-colors cursor-pointer"
              >
                List Your Business Free
              </button>
              <button
                type="button"
                onClick={() => onNavigate('01-available')}
                className="bg-[#95d700] hover:bg-[#86c200] border border-white/20 h-[48px] w-full sm:w-[296px] rounded-[12px] font-bold text-[14px] text-[#0f172a] transition-colors cursor-pointer"
              >
                Advertise Your Business
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer (Figma node 26939:1617) */}
      <footer className="mt-auto bg-white border-t border-[#e5e7eb]/70">
        <div className="mx-auto max-w-[1280px] px-[24px] py-[48px]">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-[40px]">
            <div>
              <button
                type="button"
                onClick={() => onNavigate('23-cn-landing')}
                className="cursor-pointer"
                aria-label="Connect Nigeria Home"
              >
                <img
                  src={cnLogoFooter}
                  alt="Connect Nigeria"
                  className="h-[54px] w-auto object-contain"
                />
              </button>
            </div>

            <div>
              <h3 className="text-[14px] uppercase tracking-[0.35px] text-[#6b7280]">Navigation</h3>
              <ul className="mt-[12px] flex flex-col gap-[8px] text-[16px] text-[#0f172a]">
                {['Business', 'Cars', 'Deals', 'Events', 'Jobs', 'Real Estate'].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => scrollToSection('cn-explore-more')}
                      className="hover:text-[#00882a] cursor-pointer"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[14px] uppercase tracking-[0.35px] text-[#6b7280]">About</h3>
              <ul className="mt-[12px] flex flex-col gap-[8px] text-[16px] text-[#0f172a]">
                {['Contact Us', 'FAQs', 'Terms of Use', 'Privacy Policy'].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => onNavigate('00-dashboard')}
                      className="hover:text-[#00882a] cursor-pointer"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[14px] uppercase tracking-[0.35px] text-[#6b7280]">
                Stay Updated
              </h3>
              <ul className="mt-[12px] flex flex-col gap-[8px] text-[16px] text-[#0f172a]">
                {[
                  { label: 'Advertise', action: () => scrollToSection('cn-grow-cta') },
                  { label: 'Articles', action: () => scrollToSection('cn-latest-articles') },
                  { label: 'Business Mixer', action: () => scrollToSection('cn-featured-events') },
                  { label: 'Gift Cards', action: () => onNavigate('01-available') },
                  {
                    label: 'Club Connect',
                    action: () =>
                      onSelectProduct(
                        CN_PRODUCTS.find((p) => p.slug === 'club-connect-starter-membership') ||
                          CN_PRODUCTS[2]
                      ),
                  },
                  { label: 'CNTV', action: () => onNavigate('00-dashboard') },
                  { label: 'CN Family', action: () => onNavigate('00-dashboard') },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={item.action}
                      className="hover:text-[#00882a] cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-[48px] pt-[24px] border-t border-[#e5e7eb] flex flex-col sm:flex-row items-center justify-between gap-[16px]">
            <p className="text-[14px] text-[#334155]">
              © 2026 ConnectNigeria.com — All Rights Reserved
            </p>
            <div className="flex items-center gap-[24px]">
              <img src={socialFacebook} alt="Facebook" width={24} height={24} />
              <img src={socialInstagram} alt="Instagram" width={24} height={24} />
              <img src={socialTwitter} alt="X (Twitter)" width={24} height={24} />
              <img src={socialLinkedin} alt="LinkedIn" width={24} height={24} />
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Feedback Button (from cn-staging.vercel.app) */}
      <button
        type="button"
        onClick={() => {
          setFeedbackOpen(true);
          setFeedbackSent(false);
        }}
        className="fixed left-0 top-1/2 -translate-y-1/2 z-40 rounded-r-[10px] bg-[#0f172a] text-white px-[10px] py-[14px] text-[12px] font-bold tracking-wider uppercase shadow-lg hover:bg-[#1b7a10] transition-colors cursor-pointer [writing-mode:vertical-rl]"
      >
        Feedback
      </button>

      {feedbackOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-[20px]">
          <div className="bg-white rounded-[16px] max-w-[420px] w-full p-[24px] shadow-2xl flex flex-col gap-[14px]">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-[#010817]">Share Feedback</h3>
              <button
                type="button"
                onClick={() => setFeedbackOpen(false)}
                className="text-[14px] text-[#64748b] hover:text-[#010817] cursor-pointer"
              >
                ✕
              </button>
            </div>
            {feedbackSent ? (
              <p className="text-[14px] text-[#1b7a10] font-semibold py-[12px]">
                ✓ Thank you! Your feedback has been received.
              </p>
            ) : (
              <>
                <textarea
                  rows={3}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Tell us how we can improve Connect Nigeria..."
                  className="border border-[#d0d5dd] rounded-[10px] p-[12px] text-[14px] outline-none focus:border-[#1b7a10]"
                />
                <button
                  type="button"
                  onClick={() => {
                    setFeedbackSent(true);
                    setFeedbackText('');
                  }}
                  className="bg-[#1b7a10] hover:bg-[#166b0d] text-white rounded-[10px] py-[10px] font-semibold text-[14px] cursor-pointer"
                >
                  Submit Feedback
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Dismissible PWA Install Bar (from cn-staging.vercel.app) */}
      {showPwaBar && (
        <div className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-[#e5e7eb] shadow-lg">
          <div className="mx-auto max-w-[1200px] px-[20px] py-[12px] flex items-center justify-between gap-[16px]">
            <div className="flex items-center gap-[12px] min-w-0">
              <img
                src={cnLogoHeader}
                alt="ConnectNigeria"
                className="h-[28px] w-auto object-contain shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[14px] font-bold text-[#010817] truncate">
                  Install ConnectNigeria
                </p>
                <p className="text-[12px] text-[#64748b] truncate">
                  Get the full app experience + push notifications
                </p>
              </div>
            </div>
            <div className="flex items-center gap-[10px] shrink-0">
              <button
                type="button"
                onClick={() => setShowPwaBar(false)}
                className="bg-[#1b7a10] hover:bg-[#166b0d] text-white px-[14px] py-[7px] rounded-[8px] text-[13px] font-semibold cursor-pointer"
              >
                Install App
              </button>
              <button
                type="button"
                onClick={() => setShowPwaBar(false)}
                className="text-[14px] text-[#64748b] hover:text-[#010817] px-[6px] cursor-pointer"
                aria-label="Dismiss install banner"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
