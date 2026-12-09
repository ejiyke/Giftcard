export interface DoubleDecemberPlan {
  id: string;
  group: 'Quote Request' | 'ClubConnect' | 'Adverts' | 'Featured Listing';
  name: string;
  price: number;
  value2x: number;
  duration: string;
  popular?: boolean;
  subtitle?: string;
  features: string[];
}

export const DOUBLE_DECEMBER_PLANS: DoubleDecemberPlan[] = [
  // Quote Request (3 plans)
  {
    id: 'qr-starter',
    group: 'Quote Request',
    name: 'Quote Request Starter Plan',
    price: 3000,
    value2x: 6000,
    duration: '/pack',
    features: [
      'Receive verified lead requests in your category',
      '2X Bonus: Double your quote credits automatically',
      'Direct customer chat & counter-offer tools',
      'CAC-verified business badge eligibility',
    ],
  },
  {
    id: 'qr-pro',
    group: 'Quote Request',
    name: 'Quote Request Pro Plan',
    price: 10000,
    value2x: 20000,
    duration: '/pack',
    popular: true,
    features: [
      'Priority access to high-intent project requests',
      '2X Bonus: Double quote credits at half the cost',
      'Instant SMS & WhatsApp lead notifications',
      'Featured pro profile placement in your LGA',
    ],
  },
  {
    id: 'qr-business',
    group: 'Quote Request',
    name: 'Quote Request Business Plan',
    price: 25000,
    value2x: 50000,
    duration: '/pack',
    features: [
      'Multi-category nationwide quote access',
      '2X Bonus: Double credits valid across 36 states',
      'Dedicated verified pro support & analytics',
      'Team access for up to 3 sales reps',
    ],
  },
  // ClubConnect (3 plans)
  {
    id: 'cc-quarterly',
    group: 'ClubConnect',
    name: 'Single User Quarterly membership plan',
    price: 30000,
    value2x: 60000,
    duration: '/90 days',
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
    group: 'ClubConnect',
    name: 'Single user Yearly membership plan',
    price: 60000,
    value2x: 120000,
    duration: '/365 days',
    popular: true,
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
    group: 'ClubConnect',
    name: 'Corporate Access Yearly Membership Plan',
    price: 120000,
    value2x: 240000,
    duration: '/365 days',
    features: [
      'Attend Business mixer events with up to 2 invitees free',
      'Multiple user access for CEO and 2 staff',
      'Access to database of CC members for package duration',
      'Free mentoring / Learning session Yearly',
      '30% off advertising services on CN',
      'Free featured listing for 3 months',
      'One social media feature on the brand quarterly',
      'Free Banner AD of Brand on CN Platform',
      'Meet the boss session for CEO',
    ],
  },
  // Adverts (9 plans)
  {
    id: 'ad-ignition',
    group: 'Adverts',
    name: 'Ignition',
    price: 10000,
    value2x: 20000,
    duration: '/30 days',
    features: [
      'One Listing (Business, Deals, Jobs, Cars, or Events) – 1 Month',
      'Newsletter banner Insertion – 1 Day',
    ],
  },
  {
    id: 'ad-momentum',
    group: 'Adverts',
    name: 'Momentum',
    price: 25000,
    value2x: 50000,
    duration: '/30 days',
    features: [
      'Banner Ad 390×964 px – 1 week',
      'Business Listing – 1 Month',
      'Newsletter Banner Ad Insert – 1 Day',
    ],
  },
  {
    id: 'ad-accelerate',
    group: 'Adverts',
    name: 'Accelerate',
    price: 50000,
    value2x: 100000,
    duration: '/30 days',
    features: [
      'Banner Ad 343×180 px – 1 month',
      'One Listing (Deals, Jobs, Cars, or Events) – 1 Month',
      'Newsletter Banner Insertion – 1 Day',
      'Newsletter Article Insertion – 1 Day',
    ],
  },
  {
    id: 'ad-gold',
    group: 'Adverts',
    name: 'Gold',
    price: 75000,
    value2x: 150000,
    duration: '/30 days',
    features: [
      '224×480 px Banner – 1 month',
      '390×964 px Banner – 1 month',
      'Newsletter banner Ad Insert – 1 week',
      'Featured Listing – 1 Month',
      'Newsletter Article Insertion – 1×',
    ],
  },
  {
    id: 'ad-diamond',
    group: 'Adverts',
    name: 'Diamond',
    price: 150000,
    value2x: 300000,
    duration: '/30 days',
    popular: true,
    features: [
      '1296×365, 224×480, 390×964 & 343×180 px Banners – 1 month',
      'Sponsored Article ×2',
      'Newsletter Header Banner – 1 week',
      'Featured Business listing – 1 month',
      'Featured listing (Cars, Jobs, Events) – 1 month',
      'Newsletter Article Insertion ×2',
    ],
  },
  {
    id: 'ad-platinum',
    group: 'Adverts',
    name: 'Platinum',
    price: 250000,
    value2x: 500000,
    duration: '/30 days',
    features: [
      '1 Dedicated Email blast',
      'All 4 Banner sizes – 1 month each',
      'Sponsored Article ×2',
      'Newsletter Header Banner – 1 week',
      'Featured Business + Category listings – Monthly',
      'Newsletter Article Insertion ×2',
    ],
  },
  {
    id: 'ad-titian',
    group: 'Adverts',
    name: 'Titian',
    price: 500000,
    value2x: 1000000,
    duration: '/30 days',
    features: [
      '4 Banner Ads – 1 month',
      'Editorial Special (1×) + 1 Sponsored Article',
      'Dedicated Newsletter Blast (2×)',
      '1 Business Listing + 3 Product Listings – Monthly',
      'Newsletter Article Insertion (3×)',
    ],
  },
  {
    id: 'ad-elite',
    group: 'Adverts',
    name: 'Elite',
    price: 750000,
    value2x: 1500000,
    duration: '/30 days',
    features: [
      '5 Banner Ads – 1 month',
      'Editorial Special (2×) + 2 Sponsored Articles',
      'Dedicated Newsletter Blast (3×)',
      '1 Business Listing (3 months) + 5 Product Listings',
      'Newsletter Banner Insertion – 2 weeks',
    ],
  },
  {
    id: 'ad-executive',
    group: 'Adverts',
    name: 'Executive',
    price: 1000000,
    value2x: 2000000,
    duration: '/30 days',
    subtitle: 'Fully tailored maximum brand exposure. Contact the team to build a custom mix.',
    features: [
      'Custom multi-channel homepage & newsletter takeover',
      'Dedicated account manager & campaign analytics',
      'Automatic 2X Double December bonus duration',
    ],
  },
  // Featured Listing (3 plans)
  {
    id: 'fl-weekly',
    group: 'Featured Listing',
    name: 'Weekly Plan',
    price: 2000,
    value2x: 4000,
    duration: '/7 days',
    popular: true,
    features: [
      'Priority placement on Connect Nigeria search results',
      '2X duration: 14 days total featured exposure',
    ],
  },
  {
    id: 'fl-2weeks',
    group: 'Featured Listing',
    name: '2 Weeks Plan',
    price: 3000,
    value2x: 6000,
    duration: '/14 days',
    features: [
      'Priority placement across directory & category pages',
      '2X duration: 28 days total featured exposure',
    ],
  },
  {
    id: 'fl-1month',
    group: 'Featured Listing',
    name: '1 Month Plan',
    price: 5000,
    value2x: 10000,
    duration: '/30 days',
    features: [
      'Top-of-category badge and homepage rotation',
      '2X duration: 60 days total featured exposure',
    ],
  },
];

export const DOUBLE_DECEMBER_FAQS = [
  {
    q: 'How does the Buy One, Get One FREE offer work?',
    a: 'Whenever you purchase any eligible plan during the Double December Christmas Sale, you automatically receive a second identical plan or doubled benefit at no extra cost. No promo code is needed—the 2X bonus is applied automatically.',
  },
  {
    q: 'What packages are eligible?',
    a: 'All ClubConnect memberships, Advert bundles (Ignition through Executive), and Featured Listing plans listed on the Double December page qualify for the 2X offer—and can be paid for with a Connect Nigeria Gift Card or Debit/Credit Card.',
  },
  {
    q: 'Can I use one plan myself and gift the second one?',
    a: 'Yes! You can buy for yourself to double your own duration, or select "For another user" in your cart to send the plan via optional recipient email, shareable link, or redemption code.',
  },
  {
    q: 'Is there a deadline for redeeming the free package?',
    a: 'The Double December 2X offer runs from December 1 through December 31, 2026. Your bonus plan is credited automatically upon successful payment.',
  },
];

export interface HowToGuide {
  id: 'automobiles' | 'deals' | 'events';
  categoryLabel: string;
  title: string;
  summary: string;
  stepsCount: number;
  stagesCount: number;
  stages: string[];
  walkthrough: { step: number; title: string; detail: string }[];
}

export const HOW_TO_GUIDES: HowToGuide[] = [
  {
    id: 'automobiles',
    categoryLabel: 'AUTOMOBILES',
    title: 'How to List Cars on Connect Nigeria',
    summary: 'Create a complete car listing that helps buyers find the right vehicle.',
    stepsCount: 7,
    stagesCount: 4,
    stages: ['General Info', 'Location and Features', 'Photos', 'Review'],
    walkthrough: [
      { step: 1, title: 'Sign in & open My Listings', detail: 'Access your Connect Nigeria User Dashboard and click List Now.' },
      { step: 2, title: 'Select Automobiles category', detail: 'Choose Sedan, SUV, Truck, or Commercial Vehicle.' },
      { step: 3, title: 'Enter General Info', detail: 'Add make, model, year, mileage, condition, and asking price in Naira.' },
      { step: 4, title: 'Set Location & Features', detail: 'Select State and LGA plus transmission, fuel type, and interior specs.' },
      { step: 5, title: 'Upload crisp photos', detail: 'Add exterior, dashboard, engine bay, and interior photos.' },
      { step: 6, title: 'Optional Featured Boost', detail: 'Apply a Featured Listing plan (eligible for 2X Double December & Gift Cards).' },
      { step: 7, title: 'Review & Publish', detail: 'Double-check your contact details and publish live.' },
    ],
  },
  {
    id: 'deals',
    categoryLabel: 'DEALS',
    title: 'How to List Deals on Connect Nigeria',
    summary: 'Publish a compelling offer and make every discount easy to understand.',
    stepsCount: 7,
    stagesCount: 4,
    stages: ['General Info', 'Discount', 'Photos', 'Review'],
    walkthrough: [
      { step: 1, title: 'Open Deals Manager', detail: 'Click List Now from your dashboard and select Deals.' },
      { step: 2, title: 'Add Deal Title & Description', detail: 'Write a clear headline and highlight what buyers receive.' },
      { step: 3, title: 'Configure Discount & Validity', detail: 'Set original price, deal price, and offer end date.' },
      { step: 4, title: 'Enable Gift Card & Self/Gift Checkout', detail: 'Allow shoppers to pay with Connect Nigeria Gift Cards or buy for another user.' },
      { step: 5, title: 'Upload Product Photos', detail: 'Use bright, high-resolution images showing your product or service.' },
      { step: 6, title: 'Add Merchant Location & Phone', detail: 'Select State and LGA so nearby buyers can find you.' },
      { step: 7, title: 'Review & Publish', detail: 'Submit for instant verification and go live on Connect Nigeria Deals.' },
    ],
  },
  {
    id: 'events',
    categoryLabel: 'EVENTS',
    title: 'How to List Events on Connect Nigeria Events',
    summary: 'Share an event with the details guests need before they attend.',
    stepsCount: 7,
    stagesCount: 5,
    stages: ['General Info', 'Location and Special Guest', 'Pricing', 'Photos', 'Review'],
    walkthrough: [
      { step: 1, title: 'Start an Event Listing', detail: 'Select Events from the List Now menu in your dashboard.' },
      { step: 2, title: 'Fill General Info', detail: 'Enter event title, category, start/end dates, and schedule.' },
      { step: 3, title: 'Set Venue & Special Guests', detail: 'Add State, LGA, landmark address, and keynote speakers.' },
      { step: 4, title: 'Configure Ticket Pricing', detail: 'Mark as Free or set paid ticket tiers in Naira.' },
      { step: 5, title: 'Upload Event Flyer', detail: 'Add a crisp event poster and venue preview photos.' },
      { step: 6, title: 'Promote with Adverts', detail: 'Optionally boost attendance with a newsletter or banner package.' },
      { step: 7, title: 'Review & Publish', detail: 'Preview your event card and publish to the Events directory.' },
    ],
  },
];

export const NIGERIA_STATES_LGAS: Record<string, string[]> = {
  Lagos: ['Ikeja', 'Eti-Osa', 'Victoria Island', 'Lekki', 'Surulere', 'Yaba', 'Apapa', 'Ojo'],
  'FCT Abuja': ['Abuja Municipal (AMAC)', 'Gwarinpa', 'Wuse', 'Maitama', 'Garki', 'Kubwa'],
  Rivers: ['Port Harcourt', 'Obio-Akpor', 'Eleme', 'Bonny'],
  Oyo: ['Ibadan North', 'Ibadan South-West', 'Oluyole', 'Akinyele'],
  Kano: ['Kano Municipal', 'Nassarawa', 'Fagge', 'Tarauni'],
  Enugu: ['Enugu North', 'Enugu South', 'Enugu East', 'Nsukka'],
};
