import { ServiceCategory, TeamMember, PortfolioItem, AddOnOption } from '../types';

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: 'weddings',
    title: 'Wedding Photography',
    description: 'Capture your love story from preparation to celebration',
    iconName: 'Heart',
    tagline: 'Timeless romance, pure emotion & cinematic storytelling',
    packages: [
      {
        id: 'wedding-photos-only',
        name: 'Photos Only',
        details: 'From makeup to end of event with full documentary coverage',
        price: 4000,
        features: [
          'Full day coverage (Bride & Groom prep to reception)',
          'High-resolution digitally retouched images',
          'Online private gallery for family & friends',
          'Highlight sneak peeks within 48 hours'
        ]
      },
      {
        id: 'wedding-photos-video',
        name: 'Photos & Video',
        details: 'Complete coverage with videography & cinematic highlights',
        price: 5000,
        popular: true,
        features: [
          'Full day dual-team photo & video coverage',
          'Cinematic wedding highlight reel (3-5 mins)',
          'Full-length ceremony & speeches edit',
          'All high-res photos on custom USB drive',
          'Drone footage included (weather permitting)'
        ]
      },
      {
        id: 'wedding-kitchen-party',
        name: 'Kitchen Party',
        details: 'Pre-wedding tradition coverage celebrating heritage and family blessings',
        price: 3500,
        features: [
          'Complete cultural ritual documentation',
          'Arrival, blessings, gifting & dance highlights',
          'Detailed portrait session for bride & matron',
          'Professionally graded photo collection'
        ]
      }
    ]
  },
  {
    id: 'events',
    title: 'Events Photography',
    description: 'Document every moment of your special occasion',
    iconName: 'Calendar',
    tagline: 'Vibrant energy, key speakers & candid guest moments',
    packages: [
      {
        id: 'event-standard',
        name: 'Standard Event (4 hrs)',
        details: 'Full event coverage with dynamic candid and group photos',
        price: 3500,
        popular: true,
        features: [
          'Up to 4 hours of professional coverage',
          'Arrivals, presentations, and atmosphere shots',
          '150+ color corrected final images',
          'Fast turnaround (3-4 business days)'
        ]
      },
      {
        id: 'event-conference',
        name: 'Conference (Full Day)',
        details: 'Complete conference documentation for corporate brands & summits',
        price: 5000,
        features: [
          'Full day keynotes, breakout sessions & networking',
          'Speaker portraits & stage action',
          'Brand sponsor and media wall coverage',
          'Same-day press image bundle for social media'
        ]
      },
      {
        id: 'event-memorial',
        name: 'Funeral / Memorial',
        details: 'Respectful ceremony coverage honoring the cherished life of loved ones',
        price: 2000,
        features: [
          'Dignified, discreet and sensitive photography',
          'Service, tributes and memorial graveside coverage',
          'High resolution keepsake gallery for the family'
        ]
      },
      {
        id: 'event-graduation',
        name: 'Graduation Package',
        details: '10 edited photos, 1 location celebrating academic achievement',
        price: 1000,
        features: [
          '10 meticulously retouched high-res photos',
          '1 scenic campus or outdoor location',
          'Gown, cap and family group poses included',
          'Delivered in digital web & print ready formats'
        ]
      }
    ]
  },
  {
    id: 'traditional',
    title: 'Traditional Ceremonies',
    description: 'Honor your cultural celebrations with professional photography',
    iconName: 'Sparkles',
    tagline: 'Rich African heritage, vibrant attire & sacred family bonds',
    packages: [
      {
        id: 'trad-engagement',
        name: 'Engagement Shoot',
        details: 'Beautiful couple portraits at scenic outdoor locations',
        price: 1500,
        features: [
          '2-hour romantic session',
          '2 outfit changes (formal & traditional)',
          '25 edited photos in high resolution',
          'Perfect for digital save-the-dates'
        ]
      },
      {
        id: 'trad-ceremony',
        name: 'Ceremony Coverage',
        details: 'Full traditional ceremony coverage and rituals',
        price: 3000,
        popular: true,
        features: [
          'Comprehensive coverage of cultural rites & gifts',
          'Elders, family delegations & couple blessings',
          'Full retouched gallery with vivid color enhancement'
        ]
      },
      {
        id: 'trad-anniversary',
        name: 'Anniversary',
        details: 'Celebrate your milestone love story and growing family',
        price: 1800,
        features: [
          'Couple & family portrait combinations',
          'Celebratory dinner or intimate gathering coverage',
          'Custom digital album keepsake'
        ]
      },
      {
        id: 'trad-baby-shower',
        name: 'Baby Shower',
        details: 'Intimate celebration welcoming new life',
        price: 1500,
        features: [
          'Decor, games, emotional speeches & gift opening',
          'Maternity-glow mother portraits',
          'Full high-res digital collection'
        ]
      }
    ]
  },
  {
    id: 'portraits',
    title: 'Portrait Photography',
    description: 'Professional portraits that capture your essence',
    iconName: 'Camera',
    tagline: 'Flattering lighting, authentic expressions & polished finishes',
    packages: [
      {
        id: 'portrait-single',
        name: 'Single Photo',
        details: 'One edited portrait for quick professional profile or headshot',
        price: 35,
        features: [
          '1 refined high-res retouched portrait',
          'Quick studio or location setup',
          'Delivered in 24 hours'
        ]
      },
      {
        id: 'portrait-mini',
        name: 'Mini Package',
        details: '5 photos, 1 outfit, 1 background',
        price: 150,
        features: [
          '5 signature retouched photos',
          '1 outfit style',
          '1 backdrop / lighting setup',
          'Ideal for LinkedIn or creative bios'
        ]
      },
      {
        id: 'portrait-sally',
        name: 'Sally Package',
        details: '8 photos, 2 outfits, 2 backgrounds',
        price: 250,
        popular: true,
        features: [
          '8 high-end retouched portraits',
          '2 distinct wardrobe looks',
          '2 creative backdrop settings',
          'Color & Black/White conversions'
        ]
      },
      {
        id: 'portrait-louie',
        name: 'Louie Package',
        details: '15 photos, 4 outfits, 2 backgrounds',
        price: 550,
        features: [
          '15 magazine-grade retouched photos',
          'Up to 4 complete outfit changes',
          '2 premium backgrounds & studio lighting styles',
          'Full commercial rights for model portfolios'
        ]
      }
    ]
  },
  {
    id: 'videography',
    title: 'Videography',
    description: 'Cinematic storytelling for your special moments',
    iconName: 'Video',
    tagline: 'High-definition 4K visuals, crisp audio & rhythmic editing',
    packages: [
      {
        id: 'video-promo',
        name: 'Promo Video',
        details: '30-60 second video tailored for TikTok, Instagram Reels & Ads',
        price: 150,
        features: [
          'Vertical 9:16 or 16:9 format',
          'Engaging cuts with licensed background music',
          'Dynamic text callouts & logo animation',
          'Optimized for mobile viral reach'
        ]
      },
      {
        id: 'video-music',
        name: 'Music Video',
        details: '1 location, basic edit with vibrant color styling',
        price: 500,
        features: [
          'Single location shoot (up to 3 hours)',
          'Performance & B-roll capture',
          'Lip-sync audio synchronization',
          'Full 1080p / 4K master export'
        ]
      },
      {
        id: 'video-corporate',
        name: 'Corporate Video',
        details: '5-10 minute production showcase or brand profile',
        price: 1500,
        popular: true,
        features: [
          'Executive interviews with wireless lapel audio',
          'B-roll footage of offices, staff & operations',
          'Company branding & title graphics',
          'Color grading & sound design mastering'
        ]
      },
      {
        id: 'video-premium',
        name: 'Premium Production',
        details: 'Multi-location, color grade, director vision & full crew',
        price: 3000,
        features: [
          'Multi-day / multi-location filming',
          'High-end cinema lenses & lighting rig',
          'Professional color grading in DaVinci Resolve',
          'Storyboarding, script assistance & voiceover mix'
        ]
      }
    ]
  }
];

export const ADD_ONS: AddOnOption[] = [
  {
    id: 'addon-drone',
    name: 'Aerial Drone Coverage (Events & Celebrations)',
    price: 1200,
    description: 'Breathtaking 4K aerial drone landscape, venue & crowd coverage'
  },
  {
    id: 'addon-photobook',
    name: 'Hardcover Luxury Photobook',
    price: 1200,
    description: 'Custom-designed 30-page flush-mount leatherette photo album'
  },
  {
    id: 'addon-extra-hour',
    name: 'Extra Hour of Shooting',
    price: 450,
    description: 'Extend coverage on location without rushing'
  },
  {
    id: 'addon-express',
    name: 'Express 48-Hour Turnaround',
    price: 600,
    description: 'Prioritized editing queue with delivery in 48 hours'
  },
  {
    id: 'addon-photographer',
    name: 'Second Lead Photographer',
    price: 1000,
    description: 'Simultaneous angles and continuous candid guest documentation'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Salifyanji Muntali',
    role: 'CEO & Lead Director',
    bio: "Founder with 6 years of experience capturing life's biggest moments. Always pushing creative boundaries and bringing out stories through mind-blowing photography and videos.",
    focus: 'Director, lead photographer',
    initials: 'SM',
    iconType: 'camera'
  },
  {
    name: 'Chongo Guevara Zimba',
    alias: 'Director Zee',
    role: 'Creative Director — "Director Zee"',
    bio: 'Brings bold creativity to every project. From scriptwriting to graphic design, creativity never stops. Strong and bold graphics that stand out to spread creative stories.',
    focus: 'Creative direction, graphics, storytelling',
    initials: 'DZ',
    iconType: 'director'
  }
];

export const PORTFOLIO_GALLERY: PortfolioItem[] = [
  // Weddings & Kitchen Party
  {
    id: 'port-wedding-1',
    title: 'Full Day Documentary Wedding - Bride & Groom',
    category: 'weddings',
    categoryLabel: 'Wedding Photography',
    matchedPackage: 'Photos Only (K4,000)',
    matchedPackageId: 'wedding-photos-only',
    description: 'Tender and intimate wedding ceremony portraiture featuring bride and groom in tailored attire, capturing genuine emotion and authentic ceremony traditions.',
    aspectRatio: 'landscape',
    location: 'Mazabuka, Southern Province',
    shotSpecs: ['Full Day Coverage', 'High-Res Digital Retouching', 'Private Web Gallery', '48h Sneak Peeks'],
    equipment: 'Sony Cinema & Prime G-Master Optics',
    deliveryTime: '7 business days'
  },
  {
    id: 'port-wedding-2',
    title: 'Bridal Party Celebration & Reception Dance',
    category: 'weddings',
    categoryLabel: 'Wedding Photography',
    matchedPackage: 'Photos & Video Package (K5,000)',
    matchedPackageId: 'wedding-photos-video',
    description: 'High-energy wedding reception celebration with joyful bridal party entrances, energetic dance floors, and heartfelt guest toasts.',
    aspectRatio: 'landscape',
    location: 'Southern Province & Across Zambia',
    shotSpecs: ['Dual Photo + Video Crew', 'Cinematic 4K Highlight Reel', 'Full Ceremony Edit', 'Drone Aerials'],
    equipment: 'Sony FX3 Cinema & Ronin Gimbal',
    deliveryTime: '10-14 business days'
  },
  {
    id: 'port-wedding-3',
    title: 'Kitchen Party Cultural Documentation',
    category: 'weddings',
    categoryLabel: 'Wedding Photography',
    matchedPackage: 'Kitchen Party Package (K3,500)',
    matchedPackageId: 'wedding-kitchen-party',
    description: 'Sacred pre-wedding Zambian ritual coverage celebrating heritage, bride & matron styling portraits, elders blessings, gifting, and vibrant dance.',
    aspectRatio: 'landscape',
    location: 'Mazabuka, Southern Province',
    shotSpecs: ['Cultural Ritual Documentation', 'Bride & Matron Portraiture', 'Blessing Ceremony', 'Color Graded Suite'],
    equipment: 'Directional Speedlights & Ambient Glass',
    deliveryTime: '5-7 business days'
  },

  // Traditional Ceremonies & Family Milestones
  {
    id: 'port-trad-toddler',
    title: 'Princess Milestone Birthday & Family Celebration',
    category: 'traditional',
    categoryLabel: 'Traditional Ceremonies',
    matchedPackage: 'Baby Shower & Milestone (K1,500)',
    matchedPackageId: 'trad-baby-shower',
    description: 'Delightful milestone birthday studio portrait of little girl in pink princess outfit with vibrant party balloons on studio pedestal against soft pastel backdrop.',
    aspectRatio: 'portrait',
    location: 'Mazabuka, Southern Province',
    shotSpecs: ['Maternal Glow & Milestones', 'Studio Props & Balloons', 'Family Keepsake', 'Full High-Res Gallery'],
    equipment: 'Soft Natural Diffusers & Strobes',
    deliveryTime: '3 business days'
  },
  {
    id: 'port-trad-1',
    title: 'Traditional Ceremony & Rites Coverage',
    category: 'traditional',
    categoryLabel: 'Traditional Ceremonies',
    matchedPackage: 'Ceremony Coverage (K3,000)',
    matchedPackageId: 'trad-ceremony',
    description: 'Comprehensive documentation of cultural rites, colorful Chitenge attire, delegation arrivals, and family elder blessings.',
    aspectRatio: 'portrait',
    location: 'Mazabuka, Southern Province',
    shotSpecs: ['Cultural Protocol Documenting', 'Family Delegations', 'Gifting & Blessings', 'Vivid Color Grading'],
    equipment: 'Full-Frame Sensors & Fast Primes',
    deliveryTime: '5 business days'
  },
  {
    id: 'port-trad-2',
    title: 'Traditional Engagement Outdoor Session',
    category: 'traditional',
    categoryLabel: 'Traditional Ceremonies',
    matchedPackage: 'Engagement Shoot (K1,500)',
    matchedPackageId: 'trad-engagement',
    description: 'Intimate outdoor couple session featuring both traditional Zambian attire and modern formal looks at scenic natural backdrops.',
    aspectRatio: 'landscape',
    location: 'Kafue River & Mazabuka Estates',
    shotSpecs: ['2-Hour Romantic Session', '2 Attire Changes', '25 Signature Retouches', 'Save-The-Date Ready'],
    equipment: '85mm F/1.4 Portrait Lens',
    deliveryTime: '3-4 business days'
  },
  {
    id: 'port-trad-3',
    title: 'Milestone Anniversary Gathering',
    category: 'traditional',
    categoryLabel: 'Traditional Ceremonies',
    matchedPackage: 'Anniversary Package (K1,800)',
    matchedPackageId: 'trad-anniversary',
    description: 'Multi-generational family gathering honoring longstanding marital bonds, elders, grandchildren, and family keepsake album.',
    aspectRatio: 'landscape',
    location: 'Livingstone, Southern Province',
    shotSpecs: ['Family Generation Portraits', 'Banquet & Toasts', 'Custom Digital Keepsake', 'Archival Quality'],
    equipment: '35mm & 50mm Prime Lenses',
    deliveryTime: '5 business days'
  },

  // Portraits & Studio
  {
    id: 'port-portraits-fashion',
    title: 'Scarlet Bell-Sleeve Glamour & Birthday Session',
    category: 'portraits',
    categoryLabel: 'Portrait Photography',
    matchedPackage: 'Sally Package (8 Photos - K250)',
    matchedPackageId: 'portrait-sally',
    description: 'Striking glamour portrait in vibrant scarlet red bell-sleeved mini dress with dramatic studio spotlighting, sleek braided styling, and flawless skin retouching.',
    aspectRatio: 'portrait',
    location: 'Sally Louie Studio, Mazabuka',
    shotSpecs: ['8 Signature Retouched Edits', '2 Distinct Wardrobes', 'Directional Studio Spot', 'High-End Retouch'],
    equipment: 'Studio Strobes & Octabox Softboxes',
    deliveryTime: '48 hours'
  },
  {
    id: 'port-portraits-urban',
    title: 'Urban Streetwear & Creative Editorial Session',
    category: 'portraits',
    categoryLabel: 'Portrait Photography',
    matchedPackage: 'Louie Package (15 Photos - K550)',
    matchedPackageId: 'portrait-louie',
    description: 'Edgy male fashion editorial portrait in distressed denim jacket, retro sunglasses, chains, and moody sculptural studio shadow play.',
    aspectRatio: 'portrait',
    location: 'Sally Louie Studio, Mazabuka',
    shotSpecs: ['15 Magazine-Grade Retouches', 'Creative Shadow Projection', 'Editorial Lighting', 'Commercial Rights'],
    equipment: 'Calibrated Studio Rig & Cinema Glass',
    deliveryTime: '48-72 hours'
  },
  {
    id: 'port-portraits-highfashion',
    title: 'High-Angle Studio Fashion & Flared Trouser Session',
    category: 'portraits',
    categoryLabel: 'Portrait Photography',
    matchedPackage: 'Louie Package (15 Photos - K550)',
    matchedPackageId: 'portrait-louie',
    description: 'High-fashion editorial pose in modern black crop top, flared trousers with chain accessory, and dark sunglasses against vibrant pink seamless studio backdrop.',
    aspectRatio: 'portrait',
    location: 'Sally Louie Studio, Mazabuka',
    shotSpecs: ['High-Angle Perspective', 'Creative Seamless Backdrop', 'Fashion Wardrobe Retouch', 'Model Portfolio'],
    equipment: 'Overhead Softbox & High-Key Rig',
    deliveryTime: '48 hours'
  },
  {
    id: 'port-portraits-streetwear',
    title: 'Streetwear & Tactical Utility Chair Poses',
    category: 'portraits',
    categoryLabel: 'Portrait Photography',
    matchedPackage: 'Sally Package (8 Photos - K250)',
    matchedPackageId: 'portrait-sally',
    description: 'Dynamic urban studio poses featuring black leather gloves, tactical workwear jacket, eyewear, and floor-level rim lighting.',
    aspectRatio: 'portrait',
    location: 'Sally Louie Studio, Mazabuka',
    shotSpecs: ['Posed Studio Chair Series', 'Floor Rim Lighting', 'High-Contrast Shadows', 'Sharp Detail Grading'],
    equipment: 'Grid Spotlights & Fill Panels',
    deliveryTime: '48 hours'
  },
  {
    id: 'port-portraits-floral',
    title: 'Floral Elegance & Pillbox Fascinator Session',
    category: 'portraits',
    categoryLabel: 'Portrait Photography',
    matchedPackage: 'Mini Package (5 Photos - K150)',
    matchedPackageId: 'portrait-mini',
    description: 'Graceful formal portrait in vibrant floral print dress with royal purple fascinator hat and gentle teal studio backdrop.',
    aspectRatio: 'square',
    location: 'Sally Louie Studio, Mazabuka',
    shotSpecs: ['5 Polished Retouched Frames', 'Church & Formal Wear', 'Soft Beauty Lighting', 'Print Ready Master'],
    equipment: 'Large Beauty Dish & Diffuser',
    deliveryTime: '24-48 hours'
  },
  {
    id: 'port-portraits-executive',
    title: 'Executive Monochromatic Pleated Portrait',
    category: 'portraits',
    categoryLabel: 'Portrait Photography',
    matchedPackage: 'Sally Package (8 Photos - K250)',
    matchedPackageId: 'portrait-sally',
    description: 'Refined corporate and personal branding portrait in monochromatic patterned dress against soft olive green backdrop.',
    aspectRatio: 'portrait',
    location: 'Sally Louie Studio, Mazabuka',
    shotSpecs: ['Executive Poise', 'Soft Earth-Tone Backdrop', 'Natural Skin Retouch', 'Social & Bio Ready'],
    equipment: 'Directional Key & Rim Lighting',
    deliveryTime: '48 hours'
  },
  {
    id: 'port-portraits-casual',
    title: 'Lifestyle Knitwear & High Stool Session',
    category: 'portraits',
    categoryLabel: 'Portrait Photography',
    matchedPackage: 'Mini Package (5 Photos - K150)',
    matchedPackageId: 'portrait-mini',
    description: 'Relaxed lifestyle studio shoot in cozy knitwear, glasses, and earth-toned caramel backdrop.',
    aspectRatio: 'portrait',
    location: 'Sally Louie Studio, Mazabuka',
    shotSpecs: ['Lifestyle High Stool Poses', 'Warm Earth Tones', 'Authentic Expression', 'Instant Web Export'],
    equipment: 'Soft Amber Ambient Strobe',
    deliveryTime: '24-48 hours'
  },

  // Events & Conferences
  {
    id: 'port-events-3',
    title: 'University & College Graduation Commemoration',
    category: 'events',
    categoryLabel: 'Events Photography',
    matchedPackage: 'Graduation Package (K1,000)',
    matchedPackageId: 'event-graduation',
    description: 'Triumphant academic milestone portrait with royal purple gown, green stole, black mortarboard cap, and raised celebratory fist.',
    aspectRatio: 'portrait',
    location: 'Southern Province Academic Grounds',
    shotSpecs: ['10 Retouched High-Res Photos', '1 Scenic Campus Location', 'Family & Solo Combinations', 'Print Ready Master Files'],
    equipment: 'Outdoor Fill Reflector & 70-200mm F/2.8',
    deliveryTime: '48 hours'
  },
  {
    id: 'port-events-1',
    title: 'Full Day Corporate Summit & Conference',
    category: 'events',
    categoryLabel: 'Events Photography',
    matchedPackage: 'Conference Full Day (K5,000)',
    matchedPackageId: 'event-conference',
    description: 'Comprehensive high-level coverage of plenary keynotes, breakout panels, VIP handshakes, brand sponsor walls, and rapid press bundles.',
    aspectRatio: 'landscape',
    location: 'Mazabuka & Southern Province',
    shotSpecs: ['Full Day Continuous Capture', 'Speaker & Panel Action', 'Brand Wall & Sponsors', 'Same-Day Press Bundle'],
    equipment: 'Dual Silent Shutter Bodies & Fast Zooms',
    deliveryTime: 'Same-day press + 3 days full gallery'
  },
  {
    id: 'port-events-2',
    title: 'Standard Event & Gala Celebration',
    category: 'events',
    categoryLabel: 'Events Photography',
    matchedPackage: 'Standard Event (4 hrs - K3,500)',
    matchedPackageId: 'event-standard',
    description: 'Dynamic event documentation covering arrivals, awards presentations, stage entertainment, and lively guest social atmosphere.',
    aspectRatio: 'landscape',
    location: 'Mazabuka Golf Club & Banquet Suites',
    shotSpecs: ['4 Hours Continuous Coverage', '150+ Color-Corrected Images', 'Stage Action & Awards', 'Candid Guest Moments'],
    equipment: 'Low-Light High ISO Sensors',
    deliveryTime: '3-4 business days'
  },

  // Videography & Cinematic Stills
  {
    id: 'port-video-1',
    title: 'Corporate Brand Showcase & Profile Film',
    category: 'videography',
    categoryLabel: 'Videography',
    matchedPackage: 'Corporate Video (K1,500)',
    matchedPackageId: 'video-corporate',
    description: '5-10 minute executive production directed by Director Zee with wireless lapel audio, facility B-roll, motion graphics, and DaVinci color grading.',
    aspectRatio: 'landscape',
    location: 'Mazabuka Commercial District & Estates',
    shotSpecs: ['5-10 Min Master Film', 'Executive Lapel Audio', 'B-Roll & Facility Stills', 'DaVinci Resolve Grade'],
    equipment: 'Sony FX3 Cinema Line & DJI Mic Rig',
    deliveryTime: '7-10 business days'
  },
  {
    id: 'port-video-2',
    title: 'Viral Social Media Promo Video',
    category: 'videography',
    categoryLabel: 'Videography',
    matchedPackage: 'Promo Video (K150)',
    matchedPackageId: 'video-promo',
    description: 'High-energy 30-60 second vertical video engineered for TikTok, Instagram Reels, and ads with licensed music and bold title cards.',
    aspectRatio: 'portrait',
    location: 'Mazabuka, Southern Province',
    shotSpecs: ['30-60 Second Cut', '9:16 Vertical & 16:9', 'Licensed Music & SFX', 'Kinetic Typography'],
    equipment: 'Gimbal Stabilized Cinema Rig',
    deliveryTime: '48 hours'
  },
  {
    id: 'port-video-3',
    title: 'Creative Music Video Production',
    category: 'videography',
    categoryLabel: 'Videography',
    matchedPackage: 'Music Video (K500)',
    matchedPackageId: 'video-music',
    description: 'Dynamic performance music video production with location lighting, atmospheric haze, lip-sync matching, and vibrant creative color.',
    aspectRatio: 'landscape',
    location: 'Soundstage / Location, Mazabuka',
    shotSpecs: ['Performance & B-Roll Setup', 'Lip-Sync Synchronization', 'Color Tone Sculpting', 'Full 4K Master Export'],
    equipment: 'Anamorphic Flare Glass & RGB Lighting',
    deliveryTime: '5-7 business days'
  }
];

export const CONTACT_INFO = {
  phones: [
    { display: '+260 776 839 500', raw: '260776839500' },
    { display: '+260 770 559 279', raw: '260770559279' }
  ],
  email: 'sallylouimuntali@gmail.com',
  instagram: '@sallylouiephotography',
  location: 'Mazabuka, Southern Province & Across Zambia',
  hours: 'Mon - Sat: 8:00 AM - 7:00 PM',
  credit: 'Created by Chongo Guevara Zimba (Director Zee)'
};

export const BRAND_STORY = {
  headline: 'Capture what matters, beautifully',
  subheading: 'Visual Journey & Price List • 2026',
  quote: 'Every frame should feel honest, not staged.',
  aboutText: [
    "Founded by Salifyanji Muntali in Mazabuka, Southern Province, Sally Louie Photography brings six years of experience capturing life's biggest moments—from weddings and events to videography, portraits, and commercial campaigns across Zambia.",
    "We believe every frame should feel honest, not staged. Whether it's a couple's first dance, a high-stakes corporate conference, or a brand's next campaign, our goal is the same: capture what matters, beautifully."
  ]
};
