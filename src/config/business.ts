export interface ProductItem {
  id: string;
  name: string;
  category: string;
  description: string;
  packSizes?: string[];
  imageSrc: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'exterior' | 'interior' | 'products' | 'bags' | 'display';
}

export interface RiceStoryStage {
  id: string;
  step: string;
  title: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
}

export interface BusinessConfig {
  brand: {
    name: string;
    wordmark: string;
    category: string;
    /** Approved logo horizontal raster lockup for header & footer. */
    approvedLogoSrc: string | null;
    approvedLogoAlt: string;
    footerLogoSrc: string | null;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    /** Null until WhatsApp availability is confirmed. */
    whatsappNumber: string | null;
    addressLines: string[];
    fullAddress: string;
    landmark: string;
    locality: string;
    city: string;
    state: string;
    country: string;
    googleMapsUrl: string;
    googleMapsEmbedUrl: string;
    /** Null until business hours are confirmed by the owner. */
    operatingHours: string[] | null;
  };
  reviews: {
    platform: string;
    listingReviewCountNote: string;
    listingUrl: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    supportingText: string;
    desktopImageSrc: string;
    desktopImageSrcSet: string;
    mobileImageSrc: string;
    imageAlt: string;
    /** Audio-free, faststart MP4 & VP9 WebM hero video (desktop 16:9 + mobile 4:3). */
    videoMp4Src: string | null;
    videoWebmSrc: string | null;
    videoMobileMp4Src: string | null;
    videoMobileWebmSrc: string | null;
    videoPosterSrc: string | null;
    videoMobilePosterSrc: string | null;
  };
  about: {
    headline: string;
    paragraphs: string[];
    audienceGroups: Array<{
      title: string;
      detail: string;
    }>;
    /** Optional genuine owner-supplied shop photograph for About section. */
    shopImageSrc: string | null;
    shopImageAlt: string;
  };
  wholesale: {
    headline: string;
    supportingText: string;
    channels: Array<{
      audience: string;
      guidance: string;
    }>;
  };
  /** Empty until varieties, descriptions, and studio photos are confirmed. */
  products: ProductItem[];
  /** Empty until illustrative rice journey assets are approved. */
  riceStory: RiceStoryStage[];
  /** Empty until genuine owner-supplied shop photographs are provided. */
  gallery: GalleryPhoto[];
}

export const businessConfig: BusinessConfig = {
  brand: {
    name: 'Harihara Traders',
    wordmark: 'HARIHARA TRADERS',
    category: 'Rice Wholesaler & Retailer',
    approvedLogoSrc: '/assets/brand/logo-nav.png',
    approvedLogoAlt: 'Harihara Traders',
    footerLogoSrc: '/assets/brand/logo-nav.png',
  },
  contact: {
    phoneDisplay: '+91 9000319234',
    phoneHref: 'tel:+919000319234',
    whatsappNumber: null,
    addressLines: [
      '11-4-488, Opposite Life Spring Hospital',
      'Chilkalguda, Secunderabad',
      'Telangana, India',
    ],
    fullAddress:
      '11-4-488, Opposite Life Spring Hospital, Chilkalguda, Secunderabad, Telangana, India',
    landmark: 'Opposite Life Spring Hospital',
    locality: 'Chilkalguda',
    city: 'Secunderabad',
    state: 'Telangana',
    country: 'India',
    googleMapsUrl:
      'https://www.google.com/maps/place/Harihara+Traders/data=!4m2!3m1!1s0x3bcb996702f66461:0x6663474ce9cbe0e',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=17.4272,78.5082&t=&z=16&ie=UTF8&iwloc=&output=embed',
    operatingHours: null,
  },
  reviews: {
    platform: 'Google',
    listingReviewCountNote: '6 Google reviews listed on Google Maps',
    listingUrl:
      'https://www.google.com/maps/place/Harihara+Traders/data=!4m2!3m1!1s0x3bcb996702f66461:0x6663474ce9cbe0e',
  },
  hero: {
    eyebrow: 'Rice Wholesaler & Retailer · Chilkalguda, Secunderabad',
    headline: 'Rooted in Tradition. Focused on Quality.',
    supportingText:
      'Discover rice products for your home and business at Harihara Traders, Secunderabad.',
    desktopImageSrc: '/assets/hero/hero-video-final.webp',
    desktopImageSrcSet: '/assets/hero/hero-video-final.webp 1280w',
    mobileImageSrc: '/assets/hero/hero-video-mobile-final.webp',
    imageAlt:
      'Handcrafted natural wooden bowl filled with uncooked white rice grains beside golden paddy stalks on warm ivory studio stone',
    videoMp4Src: '/assets/hero/harihara-cinematic-hero.mp4',
    videoWebmSrc: '/assets/hero/harihara-cinematic-hero.webm',
    videoMobileMp4Src: '/assets/hero/harihara-cinematic-hero-mobile.mp4',
    videoMobileWebmSrc: '/assets/hero/harihara-cinematic-hero-mobile.webm',
    videoPosterSrc: '/assets/hero/hero-video-final.webp',
    videoMobilePosterSrc: '/assets/hero/hero-video-mobile-final.webp',
  },
  about: {
    headline: 'Your Chilkalguda rice shop and wholesale counter',
    paragraphs: [
      'Harihara Traders is a rice wholesaler and retail rice shop at 11-4-488, Opposite Life Spring Hospital, Chilkalguda, Secunderabad.',
      'As local rice traders in Secunderabad, we welcome walk-in household buyers as well as commercial enquiries. Visit the store in person to see current grain stocks or call +91 9000319234 for wholesale rice enquiries before your trip.',
    ],
    audienceGroups: [
      {
        title: 'Household & Retail Buyers',
        detail:
          'Walk into our Chilkalguda store to compare available rice varieties in person for daily family cooking.',
      },
      {
        title: 'Grocery & Kirana Stores',
        detail:
          'Direct wholesale counter access for neighbourhood provision merchants and local retail shops.',
      },
      {
        title: 'Restaurants, Hotels & Caterers',
        detail:
          'Dedicated trade enquiries handled directly by phone or at the shop counter for commercial kitchens.',
      },
    ],
    shopImageSrc: null,
    shopImageAlt: 'Harihara Traders storefront in Chilkalguda, Secunderabad',
  },
  wholesale: {
    headline: 'For Your Home. For Your Business.',
    supportingText:
      'From single household purchases to commercial kitchen and store sourcing, speak directly with our Chilkalguda counter for current availability.',
    channels: [
      {
        audience: 'Retail & Walk-In Purchases',
        guidance:
          'Visit us opposite Life Spring Hospital in Chilkalguda or call ahead to check today’s available rice stocks.',
      },
      {
        audience: 'Wholesale & Trade Enquiries',
        guidance:
          'Call +91 9000319234 directly to discuss bulk requirements and confirm availability with the store.',
      },
    ],
  },
  products: [],
  riceStory: [],
  gallery: [],
};
