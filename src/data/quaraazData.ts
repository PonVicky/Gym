export interface ProgramItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface InfrastructureItem {
  icon: string;
  title: string;
  description: string;
}

export interface TrainerItem {
  name: string;
  role: string;
  specialty: string;
  image: string;
  alt: string;
}

export interface GalleryItem {
  id: string;
  category: 'EQUIPMENT' | 'TRAINING' | 'FACILITY' | 'EVENTS';
  title: string;
  image: string;
  alt: string;
}

export interface UpcomingOperation {
  id: string;
  date: string;
  day: string;
  title: string;
  description: string;
  classification: string;
  location: string;
  capacity: string;
  actionLabel: string;
}

export interface LegacyRecord {
  id: string;
  recorded: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  featured?: boolean;
  wide?: boolean;
}

export const BRAND_INFO = {
  name: "QUARAA'Z",
  fullName: "QUARAA'Z FITNESS & YOGA",
  category: 'UNISEX',
  tagline: 'Redefine your Strength',
  openingDate: '13/12/2026',
  openingDateLong: '13 DECEMBER 2026',
  openingOffer: '₹999 ONLY',
  hours: {
    unisex: '5:00 AM – 10:00 PM',
    unisexLabel: '5:00 AM to 10:00 PM (Unisex)',
    ladies: '10:30 AM – 3:30 PM',
    ladiesLabel: '10:30 AM to 3:30 PM (Exclusively for Ladies)',
  },
  phones: [
    { display: '+91 89250 12713', raw: '918925012713' },
    { display: '+91 83000 00654', raw: '918300000654' },
    { display: '+91 86102 08730', raw: '918610208730' },
  ],
  whatsappNumber: '918925012713',
  email: 'quaraazfitness@gmail.com',
  addressLine1: 'No.52, Janaki Narayanan St, SS Colony,',
  addressLine2: 'DTDC Courier Upstairs, Madurai - 16',
  fullAddress: 'No.52, Janaki Narayanan St, SS Colony, DTDC courier upstairs, Madurai-16',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=No.52+Janaki+Narayanan+St+SS+Colony+Madurai+625016',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=No.52,+Janaki+Narayanan+St,+SS+Colony,+Madurai-16&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const GYM_IMAGES = {
  gymNeonHero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCya91RnFecpgXHmGBDYtb86yC0c7rjjkwL5-vTztDRy-e9NgWY9-kryZl9e0wDH6ZR4MY2lLwf4_0R221zSP4k8sZtp55HJEyx2cdRrn8UJTIYMr7YQlMKd90igBOdUxqJsQ2uf6Q7Q6Y1AosQBsWBmZ_2DAQPajOGTBXSxDdHyhOeuRgda__-uHPG6w7uEix9aw5pMZHghpnWsG5hgNX496emM_d1Ev2rJHcyES2RdOiGYEz6dXC-tae9vLBYiKCHVpFSsnsNT9Q5',
  mainFloor:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAwVOKIU6klaW6f9yNsv6p2DCNfwSOAJbYC9z9yJOB0wdg9yu2qRH30QUsXGO_rx0p_I86JHIx5muAr7sxEblNOGaauzYasIGPlUdqUTUQ-46rCDttrYIMSj0vTgoY-EEM0pzNixFnntwlLfDIEfgavA0WrMLzVUSXfKrQubnvvhYTrMhtIVwl6pIgUvzq2iFkO-sePlxowinsWAeEXW50MV1BRq_zDXi9bSmqbtu0rORc4IVEdb5AgQsYMFlxnMgqdMp1JwZGthwLT',
  redDumbbell:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDrhXweH4ny3RYrjj1jAsjzD-Jw1wK70sAH3gSOQow6I-pEMyRTiklWjq898PLKAya-yCQ2Nqf4a7GsJk_NlOTWLMfGaiG9szbeYq1vKOv5yXybpLAWOVl66NzuSAQRUAlilIQdN8QADoYr_8WCRdGVt0V1Q8-AYaDwc0QBWpAg0qoDjythwGW76V0IuJjacA3AmrzqIOXHsPBEED9y7WCN_EP3IL2DeEYyO4QrlGYPILezXJAaYSb15gKK2iT2PXFvHxDu4Dw0X15F',
  deadliftChalk:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAmOffNHHTFogsi_-tzN57-EL3HYBlsJR0f88SLP7dOvlB522nAJRlABQ9t3c1OUwKixcnXjGV6Lgage_TkMe5-qoO9UCtXmaPOLAowGFAqHfPbEH7Abr7LS0E3j4kqFe7pI_LCrM_mVDGH_HWeeJof0dJmdvcBwMzKTu4TbFUsse1OUyReePQQqkcy50QcR8GN9WpISiyNSgNcnv17IT0tkN4i1TELB9FT7ogKcbdPKAOqtB4zUrsMb0jG7Sd8Fwn3FHc3EbSfimjf',
  precisionSteel:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD1YAmADolDLMUk2zYGcp-Os3g6b-7kUUW1QIYHNRe9yPsRXX64GlnW0v9ZsWSRtIHRWt3GY2ensD3eneGcRbHM2YzR5Q89fy5OSCKD1DmK9ciQcU1P02sI5H-OYrr-71NbzsZK9L6P-WpmWG4A8mRo-fWK2Cf-6_bZOvgzXrbwInceiNAIoDDiXtl4ljByTubTDKMCL_mVz0wIqtV1RI8qo_15dMFqZXM3VCe1yeGKnGN6yCvXX0fTInuxJuSTYtQdkBeaUUKofxgj',
  boxingRed:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBTJVNFzGbnqyBlmXTeKs9qEMsuA-BEQFckt_znjE3vDtqWEGJ69JacrHnfFjq4q_LqUtWc1m1wiujh1ovKN1u-LAUbEnmbjQH2RzUBIDiEkXli_-rq1q37Nu0TMspF6NhWI0CDDF9_DOo8eGh2qbJpyl9QZMJMFG7pjTdN9KXaVSRjtqk-ISkkyNyil91SDJVsjex3048VoWPq0mWzk3EMDY2M9QC19z3h-uhVeMeR3EYOLsCx7OAPO-lDS67SUrZhGgo2gSe3QLH2',
  squadTraining:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuATG-Qw0B0o18VpUucEjBif3rJhhW-RgODDrtZfeR0zcaAU212nfukLxyOMb0gaL88w0ZjUnkhkkzDZrpZUcfCC2MkfYYizsFQX90qSpJL4d8P2uUYbEQEFOEZViLCH0M-EKO4K7yh0ptALDD0y8qj3oC4PzPMKXjIS8oaCVIshoWGwF1a2TIBmvMXXR-Z9tp9MYXAsBIdfsup6z6rd_XP86i78HOYkS2fMf8I0FwJLBLctRqBV06fwZ1PD2YqtPDv9yvSwl13Bl-8S',
  ironPlates:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBJw-eDWMHozA-n8pkZ1bK0TVzNNO57KCHE4tO4q3C395cIrbpy5lt8L2ccrxGxYERxaqWYpzATwvQ7zSZ70-vxQ0TUNfYKXhzQ7yXuvVL5UPBO-OKIfY2-mwcHtPK6vV1_j3BjUClyxpO3m7ZRGa_NrZEh8ke--9c36p687P8r0Zr7Y2s9reXOZ1watRt3k1Ng1EujgO4L25BHmCLE3qGwQSsuVo5fOWdTJJJuZqXjfU6ERk95rR9YXfde-Fo0h0PvblbV2Gru3Z4U',
  handWrap:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAW_-crVGQ6QDJuOl1l3UTUlLqo4_xRykUoBzSWv5JRmzrb4Ie1T4sTAXvsB1A6SN9zoDAEK-_o0I8C26gA6rEwv1RPRAaN0iZUokRWV3FygaWVtE1w-14WokHqfxPFUXsGVK6vbWfbxIvVnSrWIBZlSes1pNSy8I_8CS2ArcqMEPgsTo5QaoEUi9efDWO9uKjqo9ZVO1IPzNt7gzVz_nyF8g7eRKQxThO2m7In45kn9zfr7BT7UwAx3bCC2GGgf_FGu6PpfnnCGNV3',
  pureHustle:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDfwHnFaE9FJFjJ9SFUv42sq9LwfILR4OflGlKXIHRCQJu40bvZvej9MMM-umaVN4dHkQKXY_5uQFRq502PXDFrfsLeWBzTPQbj5djGFtmk0FdzpwIuwtJIzEPqNWmaXK6pleYTQ7vk-OZ_claaNECKba--28mHdCD8cuTw1evNP-r4968XiNhTawBY_PAZg2aK6XKdy9fWhJrOMvfu1EbxO6FSPwgwXDXV7K8SUyCw_rboymAZbBhjPeEda3cEx5zqqQfyVp9O_umc',
  ironTitanHero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBv_iUFKZVwKouTjTvMDeR0nco9zSxZDf1PBjBowiHk41A9-kF1jAND0YWnJXDLgtl13zaOQXVLq_A_iHZ28B5_tAIDxqR80zLU5-b3Ffgp1qiy5-psKIhnhBFHbmC23sASvTZEhu2dha8O6QYhmYnPyrXbtaYkjKExKqH5HxNoyWDQ6U5V-hPJqC02ew8AuDj6WFy70tbPiWz5BP5DJqT9Nvyp3CVjf5SbR7Qe9nctxBdQXuSKBLBvyaZvBgqtR_pHO406auIJpz1L',
  summerSlamdown:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBiN0Ae9c6hZ8NXRDoy_UOPmEueJzI05TWH3sckVCimxM2YTshLfqMPtAoG9h9HALMxQQNDVB-yVtoj8dJDAwW2naalUXJn5p-AB4loPv_t1NJrXjIrOhQy8eANGsjFhxOuPThIt8KGF2ZIxXRsmNqXn-479EUX8mgliaXsIDFYxWi2-INh479dfVs_nfoZxRt8vbOb2z2Vbu3JEsiGKY84588rv8IgzIXLh7khkp8YDvyWdqVujUFYAypxAMSmnH0_zXQ9xhdb8gZz',
  midnightPursuit:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA7g4h083-L6Q6ZVjSOKf_7gLLoCKZM3pXtROt9ezACCG8XHFE8m66pJgOeXCNfdKMu7IhHnOM6dmXEi6uxOezHuJVYu-eMqN0CXOqE1KyK-P_O6EpR4wZqNYvdCblEqx9603K3_-PshpST0X1-_oxKQD7cj-JEboXvO5OFoOam3oHk-0Q3gBV_YsOudirqyry57b65y3YCSRMiIZD65cCriIboe8paiuXrs7ZsavoqoxoTO0azSnHpZAGjjpwQ_Y7rIn403DbeYmeg',
  alphaOpen:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAx1ORFOF6jEQftgH162cNKh432NwOXXHqH__V2MtO8Tqrr-tYU2gpCFaNfu4rlUs85iIpH4UGOROvXUcjzlqy6_rW7wiNIhslA_gW70Am0_xZQYQR9K-Uzw4wZL-R3G3peVep6GTDDVqMjy3tafVb2lafq8ahWcXKZhZbjBrskD3kbhsGw43K7SEIRGilhp-TZu7pCVYY0VdCsBsKQweAPGJFwVoURFhP1P2p2dszpnZ9H6ZuBfTFn_KeewYNCOii0nlH_kcmqN3Ei',
  turboGauntlet:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDtbJnUhcw1CEj2SCKNxGQh2U072vSHhl5FrFQu-AhzxbEBYL4UrrMGMQwYARUBhTp05vn6YSbGT15pjMnhB0tFKflaHvsfAe96Kg96jsuAVxVgYM4ujId3NBWhPqAf3I5xW2vVgkxVHddzD9y_i0NWvPTC3QW7X-1iKQMmM2-JyNhTbfGRptq6iC0E-PXwNVZSo0utqvGBUNtA8JGSYKNsXp_Mu-0QglcVzGJY5vmWsGM2LYmpToFAl_7NPMzBdo7a-Go7MfbQtLrG',
  vikram:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBuDF7QUHCLYtg6Z5UJZD70DjTQirZVrEzrIt3hg3Y_TdEL2InsGyq2zGy__LU7M-DgTq2kSrfEYC7ZJMSCRkZJehncI6nVt7XU51jdGdCM0FRfjguG7COft9JatdngWRGK-9yJgxUEs5li9sGuRbBR2da32JPY37941MTFbNzhMTq62D8C8aA035_Jm5HqjIHfIfJ8xvMzlrifH-sjuEnUpHavXnwSE9uG6vw5ydFgDRsBoSfqivJ7o5h-6zV3kSOCf4EQcyL1FH2J',
  ananya:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBWYaaLi_r3Ak0b54so7nNRct_Uwx7OyiCwJxLmV-8HLquZYk6E_Bxt49k8xHmhlhIsjeMjVkDKEtioOpm4ijfssyrzglFXOUwo5eofaS_qi8N5_8LmhHjk9YrOPGiGYB8FQNhgqgKqPBpGDqJhuC6jO5UWkOhMY2Hb5SXPsCn9366y7hYPOgy2klLidGoIvBfx6H_Wb1TCw4oNHen18ZQYdfhDZzK97X1VmQv09DvsQ7DqbolyuzzEtVfD5l760cdUFD78S0TNTAOR',
  rohit:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB4yNWLRbSnf1BAh8oqLeZN0FQCMIMxzT71vfZebhp8UGZ8rnih7TCg5-T6NFIAJOFNbM83zEa1UAJaUq8fR7yEzO2XO9YlA08y0c1JAV1LkCYF9PbxrneyCdplT4ytOWXPZjdWNU0fVKqHsrUnjn3W72P0PIeh98PC5hNy3g7exawezCf_KFK8dFvM4s26GvwSdStMk61cY9V2MFn1nToM6VsPAbAqk_6oX49WLWwVucfEbMI7eFI00sMRAlN7D5szXTgMEQ7nSxLa',
  meera:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC64-_mI-281ALl1MpiD9Bm1zElNI35BprTULiG6GvrkCJJNmU-adLe7uMprpLKnt0gYLYzhRKsSNnAPw9XpS9eF__q8GWs47l6368lL0lvkwJtxtX5PjTjkEbqSBmMlU8FJthIgdMZZDuB0PkxGs6YyP66nIn7lRBT4maCCAE3Z4vJDk44jk4UMQprNDR6fxHgcxTviuGM6ruwl1CzsBMEBwzHaKm7h9GZ6faDUPLJGg_i5GILxmftyhG11TQxc0Ob6lYACwLqDAsq',
};

export const INFRASTRUCTURE_ITEMS: InfrastructureItem[] = [
  {
    icon: 'fitness_center',
    title: 'Pro Strength Floor',
    description: 'Heavy-duty racks, free weights, and precision biomechanics machines.',
  },
  {
    icon: 'schedule',
    title: '5 AM – 10 PM Unisex',
    description: 'Flexible all-day unisex training hours to fit every schedule.',
  },
  {
    icon: 'woman',
    title: 'Ladies Exclusive Hours',
    description: 'Dedicated 10:30 AM – 3:30 PM training block exclusively for women.',
  },
  {
    icon: 'self_improvement',
    title: 'Yoga & Mind-Body Zone',
    description: 'Dedicated studio space for yoga, mobility, dance, and Zumba.',
  },
  {
    icon: 'sports_mma',
    title: 'Combat Boxing Rig',
    description: 'Heavy bags, striking drills, and high-octane cardio conditioning.',
  },
];

export const PROGRAMS_LIST: ProgramItem[] = [
  {
    id: 'gym',
    tag: 'Strength',
    title: 'Gym',
    description: 'Progressive overload, hypertrophy, and functional strength training for all levels.',
    image: GYM_IMAGES.precisionSteel,
    alt: 'Heavy dumbbells on steel rack in a dark gym',
  },
  {
    id: 'yoga',
    tag: 'Balance',
    title: 'Yoga',
    description: 'Breathwork, core alignment, flexibility, and athletic recovery sessions.',
    image: '/images/yoga.jpg',
    alt: 'Athletic woman holding a Warrior III yoga balance pose in a dark concrete studio with crimson rim lighting',
  },
  {
    id: 'dance',
    tag: 'Rhythm',
    title: 'Dance',
    description: 'High-energy choreography workouts built to boost stamina and coordination.',
    image: '/images/dance.jpg',
    alt: 'Athletic dancers mid-leap in a dark concrete studio with volumetric spotlights and red rim lighting',
  },
  {
    id: 'zumba',
    tag: 'Cardio',
    title: 'Zumba',
    description: 'Electrifying group rhythm training to incinerate calories and lift your mood.',
    image: GYM_IMAGES.squadTraining,
    alt: 'High-energy group cardio and Zumba session',
  },
  {
    id: 'boxing',
    tag: 'Combat',
    title: 'Boxing',
    description: 'Technical striking, footwork, and heavy bag conditioning.',
    image: GYM_IMAGES.boxingRed,
    alt: 'Boxer striking heavy bag under dramatic red rim lighting',
  },
];

export const TRAINERS: TrainerItem[] = [
  {
    name: 'Vikram Rathore',
    role: 'Head Strength Coach',
    specialty: 'Biomechanics, Powerlifting & Transformation Lead',
    image: GYM_IMAGES.vikram,
    alt: 'Portrait of Head Coach Vikram Rathore in gym',
  },
  {
    name: 'Ananya Sharma',
    role: 'Ladies Batch & Strength',
    specialty: 'Women’s Functional Fitness & Hypertrophy',
    image: GYM_IMAGES.ananya,
    alt: 'Portrait of Strength Coach Ananya Sharma in athletic gear',
  },
  {
    name: 'Rohit Varma',
    role: 'Boxing & HIIT Coach',
    specialty: 'Combat Conditioning & High-Intensity Circuits',
    image: GYM_IMAGES.rohit,
    alt: 'Portrait of Boxing and HIIT Coach Rohit Varma',
  },
  {
    name: 'Meera Iyer',
    role: 'Yoga & Dance Lead',
    specialty: 'Vinyasa Yoga, Zumba & Mobility Flow',
    image: GYM_IMAGES.meera,
    alt: 'Portrait of Yoga and Dance Lead Meera Iyer',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'EQUIPMENT',
    title: 'PRECISION STEEL',
    image: GYM_IMAGES.precisionSteel,
    alt: 'Industrial heavy-duty dumbbells on a steel rack',
  },
  {
    id: 'gal-2',
    category: 'TRAINING',
    title: 'REDEFINE YOUR STRENGTH',
    image: GYM_IMAGES.deadliftChalk,
    alt: 'Focused athlete performing heavy deadlift with chalk dust',
  },
  {
    id: 'gal-3',
    category: 'FACILITY',
    title: 'SS COLONY ARENA',
    image: GYM_IMAGES.mainFloor,
    alt: 'Modern dark gym interior with red racks and industrial flooring',
  },
  {
    id: 'gal-4',
    category: 'EVENTS',
    title: 'ZUMBA & DANCE SQUAD',
    image: GYM_IMAGES.squadTraining,
    alt: 'Group of athletes in synchronized group fitness session',
  },
  {
    id: 'gal-5',
    category: 'TRAINING',
    title: 'BOXING STRIKE ZONE',
    image: GYM_IMAGES.boxingRed,
    alt: 'Boxer hitting a heavy bag with red rim lighting',
  },
  {
    id: 'gal-6',
    category: 'EQUIPMENT',
    title: 'IRON FOUNDATION',
    image: GYM_IMAGES.ironPlates,
    alt: 'Monochrome barbell plates stacked in weight room',
  },
  {
    id: 'gal-7',
    category: 'TRAINING',
    title: 'PRE-ROUND WRAP',
    image: GYM_IMAGES.handWrap,
    alt: 'Athlete wrapping hands before boxing conditioning',
  },
  {
    id: 'gal-8',
    category: 'FACILITY',
    title: 'QUARAA’Z MAIN FLOOR',
    image: GYM_IMAGES.gymNeonHero,
    alt: 'Wide view of the Quaraa’z gym interior with neon lighting',
  },
  {
    id: 'gal-9',
    category: 'EVENTS',
    title: 'CARDIO IGNITION',
    image: GYM_IMAGES.pureHustle,
    alt: 'High-speed water splash after intense training session',
  },
  {
    id: 'gal-10',
    category: 'EQUIPMENT',
    title: 'REDLINE IRON',
    image: GYM_IMAGES.redDumbbell,
    alt: 'Heavy textured dumbbells under moody red ambient lights',
  },
];

export const UPCOMING_OPERATIONS: UpcomingOperation[] = [
  {
    id: 'grand-opening',
    date: '13 DEC',
    day: 'Sunday • 5:00 AM Onwards',
    title: "QUARAA'Z GRAND OPENING",
    description:
      'Inauguration at SS Colony, Madurai! Claim our inaugural ₹999 ONLY offer and explore Gym, Yoga, Dance, Zumba & Boxing.',
    classification: 'INAUGURAL OFFER • ₹999',
    location: 'No.52, Janaki Narayanan St, SS Colony, Madurai-16',
    capacity: 'Limited Founding Slots',
    actionLabel: 'CLAIM ₹999 OFFER',
  },
  {
    id: 'ladies-launch',
    date: '14 DEC',
    day: 'Mon – Sun • 10:30 AM – 3:30 PM',
    title: 'LADIES EXCLUSIVE LAUNCH',
    description:
      'Dedicated daytime training exclusively for ladies featuring Gym, Yoga, Dance & Zumba led by certified female trainers.',
    classification: 'LADIES ONLY BATCH',
    location: "Quaraa'z Studio Floor, SS Colony",
    capacity: '10:30 AM – 3:30 PM Daily',
    actionLabel: 'BOOK LADIES TRIAL',
  },
  {
    id: 'combat-yoga-weekend',
    date: '20 DEC',
    day: 'Sunday • 6:30 AM – 9:30 AM',
    title: 'BOXING & YOGA SHOWCASE',
    description:
      'Experience high-octane heavy bag boxing drills paired with restorative power yoga flow for total body conditioning.',
    classification: 'OPEN COMMUNITY SESSION',
    location: "Quaraa'z Fitness & Yoga, Madurai",
    capacity: 'Open to Founding Members',
    actionLabel: 'RESERVE SPOT',
  },
];

export const LEGACY_RECORDS: LegacyRecord[] = [
  {
    id: 'founding-preview',
    recorded: 'DEC 2026 • SS COLONY',
    title: 'STRENGTH & YOGA ZONE',
    description:
      'A closer look at our custom-built training floor upstairs at DTDC Courier, Janaki Narayanan St.',
    image: GYM_IMAGES.summerSlamdown,
    alt: 'Athletes training together in functional fitness zone',
    featured: true,
  },
  {
    id: 'boxing-rig',
    recorded: 'COMBAT STUDIO',
    title: 'BOXING & CONDITIONING',
    description: 'High-intensity striking & conditioning circuits.',
    image: GYM_IMAGES.midnightPursuit,
    alt: 'Silhouette of athlete training in dark combat studio',
    wide: true,
  },
  {
    id: 'free-weights',
    recorded: 'PRO ARSENAL',
    title: 'HEAVY IRON',
    description: 'Competition-grade plates and free weights.',
    image: GYM_IMAGES.alphaOpen,
    alt: 'Stacked heavy iron weight plates on rack',
  },
  {
    id: 'cardio-track',
    recorded: 'ENERGY LAB',
    title: 'ZUMBA & DANCE',
    description: 'High-energy rhythm and cardio endurance sessions.',
    image: GYM_IMAGES.turboGauntlet,
    alt: 'Athlete sprinting under studio lighting',
  },
];
