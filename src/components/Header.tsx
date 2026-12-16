import { useState } from 'react';
import chevronDownLg from '../assets/landing/chevron-down-lg.svg';
import chevronDown from '../assets/landing/chevron-down.svg';
import cnLogoHeader from '../assets/landing/cn-logo-header.png';
import userIcon from '../assets/landing/user-icon.svg';
import { CN_PRODUCTS, type CNProduct } from '../data/products';
import type { ScreenId } from '../types/giftCard';

interface HeaderProps {
  onNavigate: (screen: ScreenId) => void;
  activeGiftCardCount?: number;
  onSelectProduct?: (product: CNProduct) => void;
  onScrollToSection?: (sectionId: string) => void;
}

export function Header({
  onNavigate,
  activeGiftCardCount = 0,
  onSelectProduct,
  onScrollToSection,
}: HeaderProps) {
  const [discoverOpen, setDiscoverOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleSectionOrHome = (sectionId: string, fallbackScreen: ScreenId = '23-cn-landing') => {
    setDiscoverOpen(false);
    if (onScrollToSection) {
      onScrollToSection(sectionId);
    } else {
      onNavigate(fallbackScreen);
    }
  };

  const handleProductNav = (slug: string) => {
    const product = CN_PRODUCTS.find((p) => p.slug === slug) || CN_PRODUCTS[0];
    if (onSelectProduct) {
      onSelectProduct(product);
    } else {
      onNavigate('24-product-detail');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#e5e7eb]/70 w-full shrink-0 font-archivo">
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

        <nav className="hidden xl:flex items-center gap-[28px] text-[15px] font-medium text-[#0f1729]">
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
                  onClick={() => {
                    setDiscoverOpen(false);
                    onNavigate('31-connect-crm');
                  }}
                  className="rounded-[8px] px-[12px] py-[8px] text-left text-[14px] font-medium text-[#0f1729] hover:bg-[#f4f7f1] cursor-pointer"
                >
                  ConnectCRM
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDiscoverOpen(false);
                    onNavigate('26-deals-directory');
                  }}
                  className="rounded-[8px] px-[12px] py-[8px] text-left text-[14px] text-[#0f1729] hover:bg-[#f4f7f1] cursor-pointer"
                >
                  Featured Deals
                </button>
                <button
                  type="button"
                  onClick={() => handleSectionOrHome('cn-featured-businesses')}
                  className="rounded-[8px] px-[12px] py-[8px] text-left text-[14px] text-[#0f1729] hover:bg-[#f4f7f1] cursor-pointer"
                >
                  Businesses
                </button>
                <button
                  type="button"
                  onClick={() => handleSectionOrHome('cn-featured-events')}
                  className="rounded-[8px] px-[12px] py-[8px] text-left text-[14px] text-[#0f1729] hover:bg-[#f4f7f1] cursor-pointer"
                >
                  Events
                </button>
                <button
                  type="button"
                  onClick={() => handleSectionOrHome('cn-explore-more')}
                  className="rounded-[8px] px-[12px] py-[8px] text-left text-[14px] text-[#0f1729] hover:bg-[#f4f7f1] cursor-pointer"
                >
                  Real Estate & Cars
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleSectionOrHome('cn-latest-articles')}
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
            onClick={() => handleSectionOrHome('cn-featured-events')}
            className="hover:text-[#00882a] transition-colors cursor-pointer"
          >
            Business Mixer
          </button>
          <button
            type="button"
            onClick={() => onNavigate('30-club-connect')}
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
            onClick={() => handleSectionOrHome('cn-latest-articles')}
            className="hover:text-[#00882a] transition-colors cursor-pointer"
          >
            Newsletter
          </button>
          <button
            type="button"
            onClick={() => handleProductNav('quote-request-service')}
            className="hover:text-[#00882a] transition-colors cursor-pointer"
          >
            Quote Request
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
                    onNavigate('32-gift-card-dashboard');
                  }}
                  className="flex items-center justify-between rounded-[8px] px-[12px] py-[9px] text-left text-[14px] font-semibold text-[#00882a] hover:bg-[#f2fce2] cursor-pointer"
                >
                  <span>Gift Card Dashboard</span>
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
  );
}
