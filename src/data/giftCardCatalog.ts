import christmasPresent from '../assets/gift-cards-gallery/christmas-present.jpg';
import christmasBauble from '../assets/gift-cards-gallery/christmas-bauble.jpg';
import newyearSparkler from '../assets/gift-cards-gallery/newyear-sparkler.jpg';
import newyearLagos from '../assets/gift-cards-gallery/newyear-lagos.jpg';
import christmasJollof from '../assets/gift-cards-gallery/christmas-jollof.jpg';
import birthday from '../assets/gift-cards-gallery/birthday.jpg';
import wedding from '../assets/gift-cards-gallery/wedding.jpg';
import newbaby from '../assets/gift-cards-gallery/newbaby.jpg';
import graduation from '../assets/gift-cards-gallery/graduation.jpg';
import highfive from '../assets/gift-cards-gallery/highfive.jpg';
import congrats from '../assets/gift-cards-gallery/congrats.jpg';
import love from '../assets/gift-cards-gallery/love.jpg';
import glam from '../assets/gift-cards-gallery/glam.jpg';
import tailoring from '../assets/gift-cards-gallery/tailoring.jpg';
import cleaning from '../assets/gift-cards-gallery/cleaning.jpg';
import smallchops from '../assets/gift-cards-gallery/smallchops.jpg';
import cheers from '../assets/gift-cards-gallery/cheers.jpg';
import giftbox from '../assets/gift-cards-gallery/giftbox.jpg';
import bouquet from '../assets/gift-cards-gallery/bouquet.jpg';
import danfo from '../assets/gift-cards-gallery/danfo.jpg';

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
  left: { title: 'New Year in Lagos', image: newyearLagos, logoTone: 'white' as const },
  right: { title: 'Glam day', image: glam, logoTone: 'white' as const },
  front: { title: 'Merry Christmas', image: christmasPresent, logoTone: 'white' as const },
};

export const GIFT_CARD_CATEGORIES: {
  id: GiftCardGalleryCategory;
  label: string;
  count: number;
}[] = [
  { id: 'all', label: 'All cards', count: 20 },
  { id: 'christmas', label: 'Christmas and New Year', count: 5 },
  { id: 'occasions', label: 'Occasions', count: 7 },
  { id: 'business', label: 'For businesses & pros', count: 4 },
  { id: 'just-because', label: 'Just because', count: 4 },
];

export const GIFT_CARD_CATALOG: GiftCardCatalogDesign[] = [
  // Christmas and New Year (5)
  {
    id: 'christmas-present',
    title: 'Merry Christmas',
    category: 'christmas',
    image: christmasPresent,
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
    id: 'newbaby',
    title: 'New baby',
    category: 'occasions',
    image: newbaby,
    logoTone: 'ink',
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
  {
    id: 'love',
    title: 'Love',
    category: 'occasions',
    image: love,
    logoTone: 'ink',
  },

  // For businesses & pros (4)
  {
    id: 'glam',
    title: 'Glam day',
    category: 'business',
    image: glam,
    logoTone: 'white',
  },
  {
    id: 'tailoring',
    title: 'New outfit',
    category: 'business',
    image: tailoring,
    logoTone: 'white',
  },
  {
    id: 'cleaning',
    title: 'Clean home',
    category: 'business',
    image: cleaning,
    logoTone: 'ink',
  },
  {
    id: 'smallchops',
    title: 'Small chops',
    category: 'business',
    image: smallchops,
    logoTone: 'ink',
  },

  // Just because (4)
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
  {
    id: 'danfo',
    title: 'From Lagos with love',
    category: 'just-because',
    image: danfo,
    logoTone: 'ink',
  },
];
