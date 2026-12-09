import { useState } from 'react';
import { ActionButton } from '../components/Buttons';
import { NIGERIA_STATES_LGAS } from '../data/doubleDecember';
import { formatNaira } from '../data/giftCards';
import { CN_PRODUCTS, type CNProduct } from '../data/products';
import type { ScreenId } from '../types/giftCard';

interface DealsDirectoryScreenProps {
  onSelectProduct: (product: CNProduct) => void;
  onNavigate: (screen: ScreenId) => void;
}

export function DealsDirectoryScreen({
  onSelectProduct,
  onNavigate,
}: DealsDirectoryScreenProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Deals' | 'Club Connect' | 'Services'>('All');
  const [selectedState, setSelectedState] = useState('');
  const [selectedLga, setSelectedLga] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const lgas = selectedState ? NIGERIA_STATES_LGAS[selectedState] || [] : [];

  const filtered = CN_PRODUCTS.filter((p) => {
    const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.vendor.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q);
    const matchState =
      !selectedState ||
      p.location.toLowerCase().includes(selectedState.toLowerCase()) ||
      p.location.toLowerCase().includes('nationwide');
    const matchLga =
      !selectedLga ||
      p.location.toLowerCase().includes(selectedLga.toLowerCase()) ||
      p.location.toLowerCase().includes('nationwide');
    return matchCat && matchSearch && matchState && matchLga;
  });

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[32px] px-[24px] md:px-[64px] pt-[32px] pb-[56px] font-archivo">
      {/* Header Banner */}
      <div className="rounded-[20px] bg-gradient-to-r from-[#0f172a] via-[#133a27] to-[#1b7a10] p-[32px] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-[20px]">
        <div className="max-w-[680px]">
          <p className="text-[12px] font-bold uppercase tracking-wider text-[#bef264]">
            Connect Nigeria Deals Directory
          </p>
          <h1 className="text-[30px] sm:text-[36px] font-extrabold leading-tight mt-[6px]">
            Discover Best Deals on Products and Services in Nigeria
          </h1>
          <p className="text-[15px] text-white/85 mt-[8px]">
            Filter by category, State, and LGA. Every deal supports paying for yourself or gifting
            to another user with a Connect Nigeria Gift Card.
          </p>
        </div>
        <div className="flex flex-wrap gap-[10px]">
          <ActionButton variant="primary" onClick={() => onNavigate('25-double-december')}>
            2X Double December
          </ActionButton>
          <ActionButton variant="secondary" onClick={() => onNavigate('27-advertise')}>
            Start Advertising
          </ActionButton>
        </div>
      </div>

      {/* Main Layout: Sidebar Filters + Listings */}
      <div className="flex flex-col lg:flex-row gap-[28px] items-start">
        {/* Filters Sidebar (matches cn-staging.vercel.app/deals) */}
        <aside className="w-full lg:w-[300px] shrink-0 bg-white rounded-[16px] border border-[#e5e7eb] p-[22px] flex flex-col gap-[20px]">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-bold text-[#010817]">Filters</h2>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedCategory('All');
                setSelectedState('');
                setSelectedLga('');
              }}
              className="text-[13px] font-semibold text-[#1b7a10] hover:underline cursor-pointer"
            >
              Reset
            </button>
          </div>

          <label className="flex flex-col gap-[6px]">
            <span className="text-[13px] font-semibold text-[#344054]">Search</span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search deals or vendors..."
              className="border border-[#d0d5dd] rounded-[8px] px-[12px] py-[9px] text-[14px] outline-none focus:border-[#1b7a10]"
            />
          </label>

          <div className="flex flex-col gap-[8px]">
            <span className="text-[13px] font-semibold text-[#344054]">Categories</span>
            <div className="flex flex-col gap-[6px]">
              {(['All', 'Deals', 'Club Connect', 'Services'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-[12px] py-[8px] rounded-[8px] text-left text-[14px] font-medium cursor-pointer transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#d7f1d3] text-[#010817] font-semibold'
                      : 'hover:bg-[#f4f4f4] text-[#475467]'
                  }`}
                >
                  {cat === 'All' ? 'All Categories' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[10px]">
            <span className="text-[13px] font-semibold text-[#344054]">Location</span>
            <select
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setSelectedLga('');
              }}
              className="border border-[#d0d5dd] rounded-[8px] px-[12px] py-[9px] text-[14px] bg-white outline-none focus:border-[#1b7a10]"
            >
              <option value="">Select State</option>
              {Object.keys(NIGERIA_STATES_LGAS).map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            <select
              value={selectedLga}
              onChange={(e) => setSelectedLga(e.target.value)}
              disabled={!selectedState}
              className="border border-[#d0d5dd] rounded-[8px] px-[12px] py-[9px] text-[14px] bg-white disabled:bg-[#f4f4f4] disabled:text-[#94a3b8] outline-none focus:border-[#1b7a10]"
            >
              <option value="">
                {selectedState ? 'All LGAs' : 'Select a state first to load LGAs'}
              </option>
              {lgas.map((lga) => (
                <option key={lga} value={lga}>
                  {lga}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-[12px] bg-[#f4f7f1] p-[14px] flex flex-col gap-[8px]">
            <p className="text-[14px] font-bold text-[#010817]">Try Quote Request</p>
            <p className="text-[12px] text-[#475467]">
              Can’t find what you’re looking for? Get competitive quotes from verified pros.
            </p>
            <button
              type="button"
              onClick={() =>
                onSelectProduct(
                  CN_PRODUCTS.find((p) => p.slug === 'quote-request-service') || CN_PRODUCTS[4]
                )
              }
              className="text-[13px] font-bold text-[#1b7a10] text-left hover:underline cursor-pointer"
            >
              Try Quote Request →
            </button>
          </div>
        </aside>

        {/* Results Grid */}
        <div className="flex-1 flex flex-col gap-[20px] w-full">
          <div className="flex items-center justify-between">
            <p className="text-[14px] text-[#64748b]">
              Showing <span className="font-bold text-[#010817]">{filtered.length}</span> verified
              listings
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[20px]">
            {filtered.map((item) => (
              <div
                key={item.slug}
                className="bg-white rounded-[14px] border border-[#e5e7eb] overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-shadow"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(item)}
                  className="relative h-[190px] w-full overflow-hidden bg-[#f1f5f9] cursor-pointer group"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute left-[12px] top-[12px] rounded-full bg-white/95 px-[10px] py-[2px] text-[12px] font-semibold text-[#010817]">
                    {item.category}
                  </span>
                </button>
                <div className="p-[18px] flex flex-col gap-[10px] flex-1">
                  <h3 className="text-[17px] font-bold text-[#010817] leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-[#64748b] truncate">{item.location}</p>
                  <p className="text-[20px] font-extrabold text-[#1b7a10]">
                    {formatNaira(item.price)}
                    {item.priceSuffix || ''}
                  </p>
                  <div className="mt-auto pt-[8px]">
                    <ActionButton
                      variant="primary"
                      onClick={() => onSelectProduct(item)}
                      className="w-full !py-[8px] !text-[14px]"
                    >
                      View & Buy
                    </ActionButton>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Newsletter Signup Band (from cn-staging.vercel.app/deals) */}
          <div className="mt-[12px] rounded-[18px] bg-[#0f172a] text-white p-[28px] flex flex-col md:flex-row items-start md:items-center justify-between gap-[20px]">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#95d700]">
                Sign up for our Newsletter
              </p>
              <h3 className="text-[22px] font-bold mt-[4px]">
                Get the latest deals, articles and business tips
              </h3>
              <p className="text-[12px] text-white/70 mt-[4px]">
                START UPS • BUSINESS • CAREER • TECH • SME • LIFESTYLE • AND MORE
              </p>
            </div>
            {subscribed ? (
              <span className="rounded-[10px] bg-[#1b7a10] px-[18px] py-[10px] text-[14px] font-semibold text-white">
                ✓ Subscribed!
              </span>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.trim()) setSubscribed(true);
                }}
                className="flex flex-col sm:flex-row gap-[8px] w-full md:w-auto"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="bg-white text-[#010817] rounded-[10px] px-[14px] py-[10px] text-[14px] outline-none min-w-[240px]"
                />
                <ActionButton type="submit" variant="primary">
                  Sign Up Now
                </ActionButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
