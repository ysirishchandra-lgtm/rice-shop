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
    /** Commercial enquiry links are disabled in this non-commercial portfolio demonstration. */
    commercialEnquiriesEnabled: boolean;
    phoneDisplay: string | null;
    phoneHref: string | null;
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
    operatingHours: string[] | null;
    portfolioDisclaimer: string;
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
    category: 'Unofficial Personal Portfolio Demonstration',
    approvedLogoSrc: '/assets/brand/logo-nav.png',
    approvedLogoAlt: 'Harihara Traders portfolio concept emblem',
    footerLogoSrc: '/assets/brand/logo-nav.png',
  },
  contact: {
    commercialEnquiriesEnabled: false,
    phoneDisplay: null,
    phoneHref: null,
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
    portfolioDisclaimer:
      'Unofficial personal portfolio demonstration for design and motion engineering review only. Not an official commercial website; live commercial enquiries are disabled.',
  },
  reviews: {
    platform: 'Google',
    listingReviewCountNote: '6 Google reviews listed on Google Maps',
    listingUrl:
      'https://www.google.com/maps/place/Harihara+Traders/data=!4m2!3m1!1s0x3bcb996702f66461:0x6663474ce9cbe0e',
  },
  hero: {
    eyebrow: 'Unofficial Portfolio Demonstration · Chilkalguda Concept',
    headline: 'Rooted in Tradition. Focused on Quality.',
    supportingText:
      'An unofficial personal portfolio demonstration showcasing editorial design and cinematic motion inspired by Harihara Traders, Secunderabad.',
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
    headline: 'An editorial rice-trade concept grounded in Chilkalguda',
    paragraphs: [
      'This personal, non-commercial portfolio demonstration presents an editorial brand and motion concept inspired by Harihara Traders at 11-4-488, Opposite Life Spring Hospital, Chilkalguda, Secunderabad.',
      'Designed strictly for design and frontend engineering demonstration, commercial ordering and live telephone enquiry channels are intentionally disabled.',
    ],
    audienceGroups: [
      {
        title: 'Household & Retail Buyers',
        detail:
          'Concept layout designed to help everyday shoppers understand store context and grain heritage clearly.',
      },
      {
        title: 'Grocery & Kirana Stores',
        detail:
          'Concept architecture structured for neighbourhood provision merchants and retail buyers.',
      },
      {
        title: 'Restaurants, Hotels & Caterers',
        detail:
          'Editorial presentation illustrating hospitality and catering trade clarity without e-commerce clutter.',
      },
    ],
    shopImageSrc: null,
    shopImageAlt: 'Harihara Traders concept reference in Chilkalguda, Secunderabad',
  },
  wholesale: {
    headline: 'For Your Home. For Your Business.',
    supportingText:
      'This section illustrates how household and commercial buyer journeys are framed in the portfolio design concept. Live commercial enquiries and phone ordering are disabled on this demonstration.',
    channels: [
      {
        audience: 'Retail & Walk-In Concept',
        guidance:
          'Demonstrates clear physical-landmark wayfinding for household buyers near Life Spring Hospital, Chilkalguda.',
      },
      {
        audience: 'Wholesale & Trade Concept',
        guidance:
          'Demonstrates structured trade-enquiry messaging for commercial buyers; live phone enquiries are disabled in this demo.',
      },
    ],
  },
  products: [],
  riceStory: [],
  gallery: [],
};
