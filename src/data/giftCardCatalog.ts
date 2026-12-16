import christmasBauble from '../assets/gift-cards-gallery/christmas-bauble.jpg';
import newyearSparkler from '../assets/gift-cards-gallery/newyear-sparkler.jpg';
import newyearLagos from '../assets/gift-cards-gallery/newyear-lagos.jpg';
import christmasJollof from '../assets/gift-cards-gallery/christmas-jollof.jpg';
import birthday from '../assets/gift-cards-gallery/birthday.jpg';
import wedding from '../assets/gift-cards-gallery/wedding.jpg';
import graduation from '../assets/gift-cards-gallery/graduation.jpg';
import highfive from '../assets/gift-cards-gallery/highfive.jpg';
import congrats from '../assets/gift-cards-gallery/congrats.jpg';
import cheers from '../assets/gift-cards-gallery/cheers.jpg';
import giftbox from '../assets/gift-cards-gallery/giftbox.jpg';
import bouquet from '../assets/gift-cards-gallery/bouquet.jpg';

// Custom Connect Nigeria gift card artworks
import cnHotDeals from '../assets/gift-cards-gallery/cn-hot-deals.jpg';
import cnCongratsCeo from '../assets/gift-cards-gallery/cn-congrats-ceo.jpg';
import cnSpotlightAds from '../assets/gift-cards-gallery/cn-spotlight-ads.jpg';
import cnLagosHustle from '../assets/gift-cards-gallery/cn-lagos-hustle.jpg';
import cnDoubleDecember from '../assets/gift-cards-gallery/cn-double-december.jpg';
import cnLaunchBusiness from '../assets/gift-cards-gallery/cn-launch-business.jpg';
import cnCloseDeals from '../assets/gift-cards-gallery/cn-close-deals.jpg';
import cnClubConnect from '../assets/gift-cards-gallery/cn-club-connect.jpg';
import cnMoreCustomers from '../assets/gift-cards-gallery/cn-more-customers.jpg';

import iconGift from '../assets/gift-cards-gallery/icon-gift.png';
import iconPriceTag from '../assets/gift-cards-gallery/icon-price-tag.png';
import iconPadlock from '../assets/gift-cards-gallery/icon-padlock.png';
import iconHandshake from '../assets/gift-cards-gallery/icon-handshake.png';

export type GiftCardGalleryCategory =
  | 'all'
  | 'christmas'
  | 'occasions'
  | 'business'
  | 'just-because';

export interface GiftCardCatalogDesign {
  id: string;
  title: string;
  category: Exclude<GiftCardGalleryCategory, 'all'>;
  image: string;
  logoTone: 'white' | 'ink';
}

export const GIFT_CARD_3D_ICONS = {
  gift: iconGift,
  priceTag: iconPriceTag,
  padlock: iconPadlock,
  handshake: iconHandshake,
};

export const HERO_FEATURED_CARDS = {
  left: {
    id: 'launch-business',
    title: 'Launch Your Business',
    image: cnLaunchBusiness,
    logoTone: 'white' as const,
  },
  right: {
    id: 'hot-deals',
    title: 'Hot Deals & Events',
    image: cnHotDeals,
    logoTone: 'white' as const,
  },
  front: {
    id: 'double-december',
    title: 'Double December 2X',
    image: cnDoubleDecember,
    logoTone: 'white' as const,
  },
};

export const GIFT_CARD_CATALOG: GiftCardCatalogDesign[] = [
  // For businesses & pros (5) — Connect Nigeria core offerings
  {
    id: 'spotlight-ads',
    title: 'Spotlight & Ads Boost',
    category: 'business',
    image: cnSpotlightAds,
    logoTone: 'white',
  },
  {
    id: 'launch-business',
    title: 'Launch Your Business',
    category: 'business',
    image: cnLaunchBusiness,
    logoTone: 'white',
  },
  {
    id: 'close-deals',
    title: 'Close More Deals',
    category: 'business',
    image: cnCloseDeals,
    logoTone: 'white',
  },
  {
    id: 'club-connect-pass',
    title: 'Club Connect Pass',
    category: 'business',
    image: cnClubConnect,
    logoTone: 'white',
  },
  {
    id: 'more-customers',
    title: 'More Customers',
    category: 'business',
    image: cnMoreCustomers,
    logoTone: 'white',
  },

  // Christmas and New Year (5)
  {
    id: 'double-december',
    title: 'Double December 2X',
    category: 'christmas',
    image: cnDoubleDecember,
    logoTone: 'white',
  },
  {
    id: 'christmas-bauble',
    title: 'Deck the tree',
    category: 'christmas',
    image: christmasBauble,
    logoTone: 'white',
  },
  {
    id: 'newyear-sparkler',
    title: 'Happy New Year',
    category: 'christmas',
    image: newyearSparkler,
    logoTone: 'white',
  },
  {
    id: 'newyear-lagos',
    title: 'New Year in Lagos',
    category: 'christmas',
    image: newyearLagos,
    logoTone: 'white',
  },
  {
    id: 'christmas-jollof',
    title: 'Christmas jollof',
    category: 'christmas',
    image: christmasJollof,
    logoTone: 'white',
  },

  // Occasions (7)
  {
    id: 'hot-deals',
    title: 'Hot Deals & Events',
    category: 'occasions',
    image: cnHotDeals,
    logoTone: 'white',
  },
  {
    id: 'congrats-ceo',
    title: 'Congrats, CEO!',
    category: 'occasions',
    image: cnCongratsCeo,
    logoTone: 'ink',
  },
  {
    id: 'birthday',
    title: 'Birthday',
    category: 'occasions',
    image: birthday,
    logoTone: 'white',
  },
  {
    id: 'wedding',
    title: 'Wedding',
    category: 'occasions',
    image: wedding,
    logoTone: 'white',
  },
  {
    id: 'graduation',
    title: 'Graduation',
    category: 'occasions',
    image: graduation,
    logoTone: 'white',
  },
  {
    id: 'highfive',
    title: 'Well done',
    category: 'occasions',
    image: highfive,
    logoTone: 'white',
  },
  {
    id: 'congrats',
    title: 'Congratulations',
    category: 'occasions',
    image: congrats,
    logoTone: 'white',
  },

  // Just because (4)
  {
    id: 'lagos-hustle',
    title: 'Lagos Hustle, Big Wins',
    category: 'just-because',
    image: cnLagosHustle,
    logoTone: 'ink',
  },
  {
    id: 'cheers',
    title: 'Cheers',
    category: 'just-because',
    image: cheers,
    logoTone: 'ink',
  },
  {
    id: 'giftbox',
    title: 'Just because',
    category: 'just-because',
    image: giftbox,
    logoTone: 'white',
  },
  {
    id: 'bouquet',
    title: 'Flowers for you',
    category: 'just-because',
    image: bouquet,
    logoTone: 'white',
  },
];

export const GIFT_CARD_CATEGORIES: {
  id: GiftCardGalleryCategory;
  label: string;
  count: number;
}[] = [
  { id: 'all', label: 'All cards', count: GIFT_CARD_CATALOG.length },
  {
    id: 'business',
    label: 'For businesses & pros',
    count: GIFT_CARD_CATALOG.filter((c) => c.category === 'business').length,
  },
  {
    id: 'christmas',
    label: 'Christmas and New Year',
    count: GIFT_CARD_CATALOG.filter((c) => c.category === 'christmas').length,
  },
  {
    id: 'occasions',
    label: 'Occasions',
    count: GIFT_CARD_CATALOG.filter((c) => c.category === 'occasions').length,
  },
  {
    id: 'just-because',
    label: 'Just because',
    count: GIFT_CARD_CATALOG.filter((c) => c.category === 'just-because').length,
  },
];
