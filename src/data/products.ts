import dealClubConnect from '../assets/products/deal-club-connect.jpg';
import dealDoorDelivery from '../assets/products/deal-door-delivery.jpg';
import dealQuoteRequest from '../assets/products/deal-quote-request.jpg';
import dealSolarCamera from '../assets/products/deal-solar-camera.jpg';
import dealTechStarter from '../assets/products/deal-tech-starter.png';
import dealVhsConversion from '../assets/products/deal-vhs-conversion.jpg';

export interface CNProduct {
  slug: string;
  orderPrefix: string;
  title: string;
  category: 'Deals' | 'Club Connect' | 'Services';
  badge: string;
  price: number;
  priceSuffix?: string;
  views: number;
  rating: string;
  reviewCount: number;
  location: string;
  vendor: string;
  vendorLocation: string;
  vendorVerified: boolean;
  vendorPhone: string;
  summary: string;
  description: string;
  image: string;
  accentBg: string;
  accentTag: string;
  specs: { label: string; value: string }[];
  highlights: string[];
}

export const CN_PRODUCTS: CNProduct[] = [
  {
    slug: 'vhs-tape-conversion-to-mp4',
    orderPrefix: 'DL-45882',
    title: 'VHS TAPE CONVERSION TO MP4',
    category: 'Deals',
    badge: 'Confirmed',
    price: 20000,
    views: 214,
    rating: '4.8',
    reviewCount: 12,
    location: '33, Olowu Street, by FirstBank, off Awolowo Way, Ikeja, Lagos',
    vendor: 'Harri-Jedi Global Resources',
    vendorLocation: 'Ikeja, Lagos',
    vendorVerified: true,
    vendorPhone: '08103442960',
    summary:
      'Convert VHS tapes, miniDV tapes, and BetacamSP tapes to crisp digital MP4 files ready for cloud backup or sharing.',
    description:
      'We convert VHS tapes, miniDV tapes, and BetacamSP tapes to MP4 and modern digital formats with lossless audio-video transfer. Preserve family memories, corporate archives, and event recordings with fast turnaround in Ikeja, Lagos. WhatsApp 08103442960 for bulk tape pickups.',
    image: dealVhsConversion,
    accentBg: 'from-[#0f172a] via-[#1b3a2f] to-[#1b7a10]',
    accentTag: 'Media Digitization',
    specs: [
      { label: 'Supported Formats', value: 'VHS, miniDV, BetacamSP → MP4' },
      { label: 'Delivery Format', value: 'USB Flash Drive or Cloud Download Link' },
      { label: 'End Date', value: '2026-12-31' },
      { label: 'Gift Card Eligible', value: 'Yes — Full or Partial Payment' },
    ],
    highlights: [
      'Verified Connect Nigeria Deals merchant',
      'Pay in full or partially with a Connect Nigeria Gift Card',
      'Buy for yourself or gift to a family member via email, link, or code',
    ],
  },
  {
    slug: 'tech-company-starter-pack',
    orderPrefix: 'DL-44985',
    title: 'Tech Company Starter Pack',
    category: 'Deals',
    badge: 'Confirmed',
    price: 45000,
    views: 192,
    rating: '4.9',
    reviewCount: 24,
    location: 'Victoria Island, Lagos',
    vendor: 'Connect Nigeria Business Services',
    vendorLocation: 'Victoria Island, Lagos',
    vendorVerified: true,
    vendorPhone: '07008005000',
    summary:
      'Everything a new Nigerian startup needs: brand identity kit, domain guidance, business directory listing, and pitch deck template.',
    description:
      'Launch your tech company faster with a curated starter bundle built for Nigerian founders. Includes a featured Connect Nigeria Business Directory profile, logo & social kit, business email setup checklist, and investor-ready pitch deck templates.',
    image: dealTechStarter,
    accentBg: 'from-[#010817] via-[#1e293b] to-[#2563eb]',
    accentTag: 'Startup Bundle',
    specs: [
      { label: 'Turnaround', value: '3–5 Business Days' },
      { label: 'Directory Listing', value: '12 Months Featured Placement' },
      { label: 'End Date', value: '2026-12-31' },
      { label: 'Gift Card Eligible', value: 'Yes — Full or Partial Payment' },
    ],
    highlights: [
      'Popular with founders across Lagos, Abuja & Port Harcourt',
      'Redeemable with Connect Nigeria Gift Cards',
      'Ideal corporate gift for new entrepreneurs',
    ],
  },
  {
    slug: 'club-connect-starter-membership',
    orderPrefix: 'CC-36501',
    title: 'Club Connect Starter Membership Plan',
    category: 'Club Connect',
    badge: '365 Days Access',
    price: 60000,
    priceSuffix: '/year',
    views: 486,
    rating: '4.9',
    reviewCount: 68,
    location: 'Nationwide · Digital + Partner Venues',
    vendor: 'Club Connect by Connect Nigeria',
    vendorLocation: 'Lagos & Nationwide',
    vendorVerified: true,
    vendorPhone: '07008005000',
    summary:
      'Save money, get more opportunities, grow your network, and learn faster with 15% off advertising reaching 1.2M+ leads.',
    description:
      'Join thousands of Nigerian businesses benefiting from Club Connect. Your 365-day Starter Membership unlocks exclusive partner networking events, 15% off advertising services reaching over 1.2 million leads, free access to our repository of grants, RFPs & investors, 2 Business Spotlight Interviews, and 3 Group Training/Strategy Sessions.',
    image: dealClubConnect,
    accentBg: 'from-[#0c2912] via-[#1b7a10] to-[#35bb25]',
    accentTag: 'Annual Membership',
    specs: [
      { label: 'Plan Duration', value: '365 Days (Annual)' },
      { label: 'Advertising Discount', value: '15% off services reaching 1.2M+ leads' },
      { label: 'Spotlight Interviews', value: '2 Business Spotlight Articles' },
      { label: 'Training & Mentoring', value: '3 Group Strategy Sessions' },
    ],
    highlights: [
      '1 Invitation to exclusive partner/networking events',
      'Access to curated Sales Leads, Grants, RFPs & Investors',
      'Buy for your own business or gift a membership to a founder',
    ],
  },
  {
    slug: 'door-to-door-duty-free-delivery',
    orderPrefix: 'DL-45003',
    title: 'DOOR TO DOOR DUTY AND TAX FREE DELIVERY',
    category: 'Deals',
    badge: 'Confirmed',
    price: 19500,
    views: 182,
    rating: '4.7',
    reviewCount: 19,
    location: 'Ikeja & Apapa Hub, Lagos',
    vendor: 'SwiftLink Cargo Nigeria',
    vendorLocation: 'Ikeja, Lagos',
    vendorVerified: true,
    vendorPhone: '08094451120',
    summary:
      'Hassle-free door-to-door parcel clearance and delivery across Lagos and major Nigerian cities with transparent pricing.',
    description:
      'Enjoy reliable door-to-door shipping and customs clearance without hidden surprises. Covers standard parcel handling, tracking updates, and doorstep delivery within Lagos and nationwide hubs.',
    image: dealDoorDelivery,
    accentBg: 'from-[#1e1b4b] via-[#312e81] to-[#0f766e]',
    accentTag: 'Logistics Deal',
    specs: [
      { label: 'Coverage', value: 'Lagos, Abuja, Port Harcourt & Nationwide' },
      { label: 'Tracking', value: 'Real-time SMS & WhatsApp Updates' },
      { label: 'End Date', value: '2026-12-31' },
      { label: 'Gift Card Eligible', value: 'Yes — Full or Partial Payment' },
    ],
    highlights: [
      'Zero hidden clearing fees',
      'Supports full or split Gift Card checkout',
      'Shareable voucher code if purchased for a client or colleague',
    ],
  },
  {
    slug: 'quote-request-service',
    orderPrefix: 'QR-251126',
    title: 'Quote Request Service',
    category: 'Services',
    badge: 'Fast Match',
    price: 25000,
    views: 340,
    rating: '4.9',
    reviewCount: 41,
    location: 'Nationwide · Connect Nigeria',
    vendor: 'Connect Nigeria Quote Request',
    vendorLocation: 'Lagos, Nigeria',
    vendorVerified: true,
    vendorPhone: '07008005000',
    summary:
      'Get matched with vetted service providers across Nigeria and receive verified competitive quotes within 24 hours.',
    description:
      'Submit your project or procurement brief once and let Connect Nigeria match you with pre-verified Nigerian businesses. Compare quotes transparently and pay securely with your debit card or Connect Nigeria Gift Card.',
    image: dealQuoteRequest,
    accentBg: 'from-[#010817] via-[#134e4a] to-[#1b7a10]',
    accentTag: 'CN Featured Service',
    specs: [
      { label: 'Provider Matching', value: 'Up to 5 Verified Vendors' },
      { label: 'Response SLA', value: 'Within 24 Hours' },
      { label: 'Coverage', value: 'All 36 States + FCT' },
      { label: 'Gift Card Eligible', value: 'Yes — Full or Partial Payment' },
    ],
    highlights: [
      'Direct integration with Connect Nigeria Gift Cards',
      'Instant checkout for yourself or a team member',
      'Verified Nigerian service providers',
    ],
  },
  {
    slug: 'solar-powered-cameras-ptz',
    orderPrefix: 'DL-43899',
    title: 'Solar Powered Cameras (PTZ)',
    category: 'Deals',
    badge: 'Confirmed',
    price: 125000,
    views: 161,
    rating: '4.6',
    reviewCount: 9,
    location: 'Computer Village, Ikeja, Lagos',
    vendor: 'OptiGuard Security Systems',
    vendorLocation: 'Ikeja, Lagos',
    vendorVerified: true,
    vendorPhone: '08035512904',
    summary:
      '4G wireless solar-powered pan-tilt-zoom outdoor security camera with night vision, motion alerts, and mobile app viewing.',
    description:
      'Protect your home, warehouse, or office 24/7 even during power outages. Features dual-lens HD video, built-in solar panel & lithium battery backup, two-way audio, and instant smartphone alerts.',
    image: dealSolarCamera,
    accentBg: 'from-[#18181b] via-[#3f3f46] to-[#d97706]',
    accentTag: 'Smart Security',
    specs: [
      { label: 'Power', value: 'Solar Panel + Built-in Lithium Battery' },
      { label: 'Connectivity', value: '4G SIM & Wi-Fi Mobile App' },
      { label: 'Warranty', value: '12 Months Merchant Warranty' },
      { label: 'Gift Card Eligible', value: 'Yes — Partial or Full Payment' },
    ],
    highlights: [
      'Works off-grid with zero NEPA dependency',
      'Split payment between Gift Card balance and Debit Card',
      'Buy for your property or gift to family',
    ],
  },
];

export const EXPLORE_CN_CATEGORIES = [
  {
    name: 'Gift Cards',
    desc: 'Buy for yourself or send to anyone via email, link, or code.',
    badge: 'New',
    action: 'gift-cards' as const,
  },
  {
    name: 'Quote Request',
    desc: 'Compare vetted quotes from trusted Nigerian service providers.',
    badge: 'Popular',
    action: 'quote' as const,
  },
  {
    name: 'Deals & Offers',
    desc: 'Save on verified products, services, and Double December bundles.',
    badge: 'Hot',
    action: 'deals' as const,
  },
  {
    name: 'Club Connect',
    desc: 'Annual business membership for networking, training & ad discounts.',
    badge: 'Save 15%+',
    action: 'club' as const,
  },
  {
    name: 'Business Directory',
    desc: 'Discover verified Nigerian businesses across 36 states & FCT.',
    badge: undefined,
    action: 'deals' as const,
  },
  {
    name: 'Real Estate & Cars',
    desc: 'Explore verified properties and vehicles across Lagos & Abuja.',
    badge: undefined,
    action: 'deals' as const,
  },
];

export function getProductBySlug(slug?: string | null): CNProduct {
  if (!slug) return CN_PRODUCTS[0];
  return CN_PRODUCTS.find((p) => p.slug === slug) || CN_PRODUCTS[0];
}
