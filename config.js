/**

 * ═══════════════════════════════════════════════════════════════

 *  PREMIUM GYM WEBSITE TEMPLATE — CONFIGURATION

 *  Edit this file to customize your entire website.

 * ═══════════════════════════════════════════════════════════════

 */



const SITE_CONFIG = {



  // ─────────────────────────────────────────────────────────────

  // WEBSITE SETTINGS

  // ─────────────────────────────────────────────────────────────

  website: {

    brandName: "Your Gym",

    tagline: "Redefine Your Limits",

    logoText: "YG",

    copyright: "© 2026 Your Gym. All rights reserved.",

    metaDescription: "Premium fitness experience — strength, transformation, excellence.",

  },



  // ─────────────────────────────────────────────────────────────

  // TYPOGRAPHY (Google Fonts — change names to swap fonts)

  // ─────────────────────────────────────────────────────────────

  typography: {

    displayFont: "Cormorant Garamond",

    bodyFont: "Outfit",

    displayWeights: "0,500;0,600;0,700",

    bodyWeights: "400;500;600;700",

  },



  // ─────────────────────────────────────────────────────────────

  // LINKS & BUTTONS — Edit all URLs and CTA destinations here

  // ─────────────────────────────────────────────────────────────

  links: {

    pages: {

      home: "index.html",

      about: "about.html",

      programs: "programs.html",

      pricing: "pricing.html",

      gallery: "gallery.html",

      contact: "contact.html",

    },

    anchors: {

      mission: "#mission",

      plans: "#plans",

      contactSection: "#contact-section",

    },

    buttons: {

      navJoin: { text: "Join Now", href: "pricing.html" },

      mobileJoin: { text: "Join Now", href: "pricing.html" },

      viewAllPrograms: { text: "View All Programs", href: "programs.html" },

      exploreProgram: { text: "Explore", href: "programs.html" },

      membershipDefault: { text: "Get Started", href: "contact.html" },

      viewGallery: { text: "View Gallery", href: "gallery.html" },

    },

    contact: {

      phoneHref: "tel:+10000000000",

      emailHref: "mailto:youremail@example.com",

      addressHref: "#",

      mapLink: "https://maps.google.com",

    },

  },



  // ─────────────────────────────────────────────────────────────

  // COLORS (CSS custom properties)

  // ─────────────────────────────────────────────────────────────

  colors: {

    bgPrimary: "#060608",

    bgSecondary: "#0c0c10",

    bgElevated: "#12121a",

    surface: "rgba(255, 255, 255, 0.04)",

    surfaceHover: "rgba(255, 255, 255, 0.08)",

    textPrimary: "#f5f5f7",

    textSecondary: "rgba(245, 245, 247, 0.65)",

    textMuted: "rgba(245, 245, 247, 0.4)",

    accent: "#d4af6a",

    accentLight: "#e8c98a",

    accentGlow: "rgba(212, 175, 106, 0.35)",

    accentSecondary: "#8b7cf6",

    border: "rgba(255, 255, 255, 0.08)",

    borderLight: "rgba(255, 255, 255, 0.12)",

    gradientPrimary: "linear-gradient(135deg, #d4af6a 0%, #8b7cf6 50%, #d4af6a 100%)",

    gradientDark: "linear-gradient(180deg, rgba(6,6,8,0) 0%, #060608 100%)",

    success: "#4ade80",

    danger: "#f87171",

  },



  // ─────────────────────────────────────────────────────────────

  // IMAGE PATHS

  // ─────────────────────────────────────────────────────────────

  images: {

    heroDesktop: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80",

    heroMobile: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80",

    aboutHero: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

    programsHero: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80",

    pricingHero: "https://images.unsplash.com/photo-1583454110551-21f2d2b7e3b8?w=1200&q=80",

    contactHero: "https://images.unsplash.com/photo-1593079831268-3381b0f4b0b5?w=1200&q=80",

    galleryHero: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80",

    aboutAtmosphere: "https://images.unsplash.com/photo-1623874514711-0f321325f318?w=1000&q=80",

    transformation: [

      { before: "https://plus.unsplash.com/premium_photo-1661858651598-739ec8be0599?q=80&w=733&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", after: "https://images.unsplash.com/photo-1606902965551-dce093cda6e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name: "Member A", duration: "12 Weeks" },

      { before: "https://plus.unsplash.com/premium_photo-1661858651598-739ec8be0599?q=80&w=733&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", after: "https://images.unsplash.com/photo-1606902965551-dce093cda6e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name: "Member B", duration: "16 Weeks" },

      { before: "https://plus.unsplash.com/premium_photo-1661858651598-739ec8be0599?q=80&w=733&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", after: "https://images.unsplash.com/photo-1606902965551-dce093cda6e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name: "Member C", duration: "20 Weeks" },

    ],

    programIcons: {

      strength: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80",

      cardio: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80",

      hiit: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80",

      personal: "https://images.unsplash.com/photo-1776710669732-177e69dd582d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

      yoga: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1220&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

      bodybuilding: "https://images.unsplash.com/photo-1603287681836-b174ce5074c2?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

    },

  },



  // ─────────────────────────────────────────────────────────────

  // NAVIGATION

  // ─────────────────────────────────────────────────────────────

  navigation: [

    { label: "Home", href: "index.html", page: "home" },

    { label: "About", href: "about.html", page: "about" },

    { label: "Programs", href: "programs.html", page: "programs" },

    { label: "Gallery", href: "gallery.html", page: "gallery" },

    { label: "Pricing", href: "pricing.html", page: "pricing" },

    { label: "Contact", href: "contact.html", page: "contact" },

  ],



  // ─────────────────────────────────────────────────────────────

  // HERO CONTENT (per page) — cta hrefs use links.pages / links.anchors

  // ─────────────────────────────────────────────────────────────

  heroes: {

    home: {

      eyebrow: "Elite Performance Studio",

      title: "Train Beyond",

      titleAccent: "Ordinary",

      subtitle: "Where discipline meets design. Experience a fitness environment crafted for those who demand excellence in every rep.",

      ctaPrimary: { text: "Explore Programs", href: "programs.html" },

      ctaSecondary: { text: "View Membership", href: "pricing.html" },

      stats: [

        { value: 15000, suffix: "+", label: "Sq Ft Facility" },

        { value: 120, suffix: "+", label: "Premium Equipment" },

        { value: 98, suffix: "%", label: "Member Satisfaction" },

      ],

    },

    about: {

      eyebrow: "Our Legacy",

      title: "Built For",

      titleAccent: "Champions",

      subtitle: "A sanctuary where ambition transforms into achievement. Discover the story behind Your Fitness Club.",

      ctaPrimary: { text: "Our Mission", href: "#mission" },

      ctaSecondary: { text: "Join Us", href: "pricing.html" },

    },

    programs: {

      eyebrow: "Curated Training",

      title: "Programs That",

      titleAccent: "Deliver",

      subtitle: "Six elite training disciplines. One uncompromising standard of excellence.",

      ctaPrimary: { text: "View Pricing", href: "pricing.html" },

      ctaSecondary: { text: "Contact Us", href: "contact.html" },

    },

    pricing: {

      eyebrow: "Membership",

      title: "Invest In",

      titleAccent: "Yourself",

      subtitle: "Choose monthly, quarterly, or yearly billing. Transparent pricing with no hidden fees.",

      ctaPrimary: { text: "Get Started", href: "contact.html" },

      ctaSecondary: { text: "View Plans", href: "#plans" },

    },

    gallery: {

      eyebrow: "Visual Tour",

      title: "Facility",

      titleAccent: "Gallery",

      subtitle: "Step inside a world-class training environment designed with architectural precision and uncompromising detail.",

      ctaPrimary: { text: "View Membership", href: "pricing.html" },

      ctaSecondary: { text: "Contact Us", href: "contact.html" },

    },

    contact: {

      eyebrow: "Connect",

      title: "Start Your",

      titleAccent: "Journey",

      subtitle: "Reach out to Your Brand. We're here to answer every question and welcome you in.",

      ctaPrimary: { text: "Contact Details", href: "#contact-section" },

      ctaSecondary: { text: "Call Now", href: "tel:+10000000000" },

    },

  },



  // ─────────────────────────────────────────────────────────────

  // HOME PAGE SECTION LINKS

  // ─────────────────────────────────────────────────────────────

  homeSections: {

    featuredPrograms: {

      eyebrow: "Training Excellence",

      title: "Featured",

      titleAccent: "Programs",

      desc: "Curated disciplines engineered for transformative results.",

      link: { text: "View All Programs", href: "programs.html" },

    },

    gallery: {

      eyebrow: "The Space",

      title: "Explore Our",

      titleAccent: "Facility",

      desc: "A curated look inside Your Gym — premium equipment, refined interiors, and an atmosphere built for elite performance.",

      link: { text: "View Gallery", href: "gallery.html" },

      previewCount: 3,

    },

  },



  // ─────────────────────────────────────────────────────────────

  // GALLERY — Replace all gallery photos here (src, alt, caption)

  // ─────────────────────────────────────────────────────────────

  gallery: {

    section: {

      eyebrow: "Inside Your Gym",

      title: "Training",

      titleAccent: "Spaces",

      desc: "Every corner of our facility is designed to inspire focus, power, and transformation.",

    },

    images: [

      {

        src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80",

        alt: "Main training floor with premium equipment",

        caption: "Main Training Floor",

        layout: "featured",

      },

      {

        src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",

        alt: "Strength and free weights zone",

        caption: "Strength Zone",

        layout: "standard",

      },

      {

        src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80",

        alt: "Cardio and conditioning area",

        caption: "Cardio Suite",

        layout: "standard",

      },

      {

        src: "https://images.unsplash.com/photo-1716307043003-dbe6a5cc496e?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

        alt: "Luxury gym interior lounge",

        caption: "Member Lounge",

        layout: "standard",

      },

      {

        src: "https://images.unsplash.com/photo-1685633224597-294ff1adfd6f?q=80&w=1300&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

        alt: "Bodybuilding and isolation stations",

        caption: "Hypertrophy Wing",

        layout: "wide",

      },

      {

        src: "https://images.unsplash.com/photo-1623874514711-0f321325f318?w=800&q=80",

        alt: "Recovery and wellness area",

        caption: "Recovery Suite",

        layout: "tall",

      },

    ],

  },



  // ─────────────────────────────────────────────────────────────

  // MARQUEE TEXT

  // ─────────────────────────────────────────────────────────────

  marquee: [

    "STRENGTH", "DISCIPLINE", "TRANSFORMATION", "EXCELLENCE",

    "POWER", "FOCUS", "RESULTS", "ELITE",

  ],



  // ─────────────────────────────────────────────────────────────

  // FEATURED PROGRAMS (Home)

  // ─────────────────────────────────────────────────────────────

  featuredPrograms: [

    { id: "strength", title: "Strength Training", desc: "Build raw power with progressive overload systems.", image: "strength", link: "programs.html#strength" },

    { id: "hiit", title: "HIIT Intensity", desc: "Maximum burn. Minimum time. Elite metabolic conditioning.", image: "hiit", link: "programs.html#hiit" },

    { id: "personal", title: "Personal Training", desc: "One-on-one coaching tailored to your unique physiology.", image: "personal", link: "programs.html#personal" },

  ],



  // ─────────────────────────────────────────────────────────────

  // PROGRAMS (Full page)

  // ─────────────────────────────────────────────────────────────

  programs: [

    { id: "strength", title: "Strength Training", category: "Power", desc: "Master compound movements with expert-guided progressive overload. Build functional strength that translates beyond the gym.", features: ["Olympic Platforms", "Power Racks", "Progressive Tracking"], image: "strength", duration: "60 min sessions" },

    { id: "cardio", title: "Cardio Conditioning", category: "Endurance", desc: "State-of-the-art cardio zones with heart-rate optimization technology for peak cardiovascular performance.", features: ["Treadmill Suites", "Rowing Stations", "Cycling Labs"], image: "cardio", duration: "45 min sessions" },

    { id: "hiit", title: "HIIT Protocol", category: "Intensity", desc: "High-intensity interval training engineered for maximum caloric burn and metabolic acceleration.", features: ["Timed Intervals", "Group Energy", "Recovery Zones"], image: "hiit", duration: "30 min sessions" },

    { id: "personal", title: "Personal Training", category: "Elite", desc: "Dedicated one-on-one sessions with certified coaches who craft bespoke programs for your goals.", features: ["Custom Plans", "Form Analysis", "Nutrition Guidance"], image: "personal", duration: "Flexible scheduling" },

    { id: "yoga", title: "Yoga & Mobility", category: "Balance", desc: "Restore, lengthen, and strengthen through premium yoga and mobility programming in serene studios.", features: ["Hot Yoga Room", "Recovery Flows", "Breathwork"], image: "yoga", duration: "75 min sessions" },

    { id: "bodybuilding", title: "Bodybuilding", category: "Aesthetics", desc: "Sculpt your physique with hypertrophy-focused training in our dedicated bodybuilding wing.", features: ["Isolation Stations", "Posing Room", "Competition Prep"], image: "bodybuilding", duration: "90 min sessions" },

  ],



  // ─────────────────────────────────────────────────────────────

  // ABOUT

  // ─────────────────────────────────────────────────────────────

  about: {

    story: {

      eyebrow: "Brand Story",

      title: "Where Vision Meets",

      titleAccent: "Velocity",

      paragraphs: [

        "Your Fitness Club was founded on a singular belief: fitness is not a hobby — it is a lifestyle of uncompromising excellence.",

        "From our first day, we invested in world-class equipment, architectural design, and coaching talent that rivals any facility globally.",

        "Today, we stand as a destination for athletes, executives, and individuals who refuse to settle for ordinary results.",

      ],

    },

    mission: {

      eyebrow: "Our Mission",

      title: "Elevate Every",

      titleAccent: "Individual",

      text: "To provide an unparalleled training environment where every member receives the tools, guidance, and community needed to achieve transformative results — physically, mentally, and beyond.",

      values: [

        { icon: "◆", title: "Excellence", desc: "No compromise in equipment, coaching, or experience." },

        { icon: "◇", title: "Community", desc: "A network of driven individuals pushing each other forward." },

        { icon: "○", title: "Innovation", desc: "Cutting-edge methods backed by sports science." },

      ],

    },

    timeline: [

      { year: "2018", title: "Foundation", desc: "Your Gym opens its doors with a vision for premium fitness." },

      { year: "2020", title: "Expansion", desc: "Facility doubles in size. Elite coaching team assembled." },

      { year: "2022", title: "Recognition", desc: "Awarded Best Premium Fitness Club in the region." },

      { year: "2024", title: "Innovation", desc: "Recovery wing and performance lab launched." },

      { year: "2026", title: "Future", desc: "Continuing to set the standard for luxury fitness." },

    ],

    atmosphere: {

      eyebrow: "The Experience",

      title: "An Atmosphere",

      titleAccent: "Unlike Any Other",

      text: "Step into a space where every detail — from ambient lighting to scent, sound, and spatial flow — has been meticulously designed to inspire peak performance.",

    },

    achievements: [

      { value: 8, suffix: "+", label: "Years of Excellence" },

      { value: 5000, suffix: "+", label: "Members Transformed" },

      { value: 6, suffix: "", label: "Elite Programs" },

      { value: 24, suffix: "/7", label: "Access Available" },

    ],

  },



  // ─────────────────────────────────────────────────────────────

  // MEMBERSHIP PLANS — Monthly, Quarterly, Yearly only

  // ─────────────────────────────────────────────────────────────

  membership: {

    sectionEyebrow: "Choose Your Plan",

    sectionTitle: "Membership",

    sectionTitleAccent: "Plans",

    sectionDesc: "Select the billing cycle that fits your lifestyle. Full premium access on every plan.",

    // Edit pricing: set price (number) + periodLabel (e.g. "/month"). Add pricePrefix: "$" if needed.
    pricePrefix: "",

    plans: [

      {

        id: "monthly",

        name: "Monthly",

        tagline: "Maximum flexibility",

        price: 0,

        periodLabel: "/month",

        billingNote: "Billed every month",

        features: ["Full gym access", "Unlimited group classes", "Locker & amenities", "Member app access"],

        featured: false,

        badge: "",

        cta: { text: "Choose Monthly", href: "contact.html" },

      },

      {

        id: "quarterly",

        name: "Quarterly",

        tagline: "Popular balance of value",

        price: 0,

        periodLabel: "/quarter",

        billingNote: "Billed every 3 months",

        features: ["Everything in Monthly", "Sauna & recovery suite", "Guest passes (2/quarter)", "Nutrition consultation"],

        featured: true,

        badge: "Most Popular",

        cta: { text: "Choose Quarterly", href: "contact.html" },

      },

      {

        id: "yearly",

        name: "Yearly",

        tagline: "Best long-term value",

        price: 0,

        periodLabel: "/year",

        billingNote: "Billed annually — save vs monthly",

        features: ["Everything in Quarterly", "Priority class booking", "Complimentary gear package", "Annual progress review"],

        featured: false,

        badge: "Best Value",

        cta: { text: "Choose Yearly", href: "contact.html" },

      },

    ],

  },



  // ─────────────────────────────────────────────────────────────

  // TESTIMONIALS

  // ─────────────────────────────────────────────────────────────

  testimonials: [

    { quote: "This isn't a gym — it's an experience. Every session feels intentional, every detail considered.", name: "Sarah M.", role: "Member since 2022", rating: 5 },

    { quote: "The coaching here operates at a completely different level. I've achieved more in six months than five years elsewhere.", name: "David K.", role: "Yearly Member", rating: 5 },

    { quote: "From the moment you walk in, you know this place is special. The atmosphere alone motivates you to push harder.", name: "Emily R.", role: "Quarterly Member", rating: 5 },

    { quote: "Worth every penny. The recovery suite and programming transformed how I approach fitness entirely.", name: "Marcus T.", role: "Member since 2023", rating: 5 },

  ],



  // ─────────────────────────────────────────────────────────────

  // FAQ

  // ─────────────────────────────────────────────────────────────

  faq: [

    { question: "What are your operating hours?", answer: "Your Gym is open 24/7 for all active members on Monthly, Quarterly, and Yearly plans." },

    { question: "Can I freeze my membership?", answer: "Yes. Quarterly and Yearly members can freeze their membership for up to 3 months per year at no additional cost." },

    { question: "Do you offer a trial period?", answer: "We offer a complimentary 3-day pass for prospective members. Contact us to schedule your visit." },

    { question: "What's the difference between the three plans?", answer: "All plans include full gym access. Quarterly adds recovery amenities and guest passes. Yearly includes priority booking and exclusive member perks." },

    { question: "What is your cancellation policy?", answer: "Monthly plans cancel with 30 days notice. Quarterly and Yearly plans are non-refundable but may be transferable — contact us for details." },

    { question: "Do you have parking?", answer: "Yes. Complimentary valet and self-parking are available for all members." },

  ],



  // ─────────────────────────────────────────────────────────────

  // CONTACT

  // ─────────────────────────────────────────────────────────────

  contact: {

    section: {

      eyebrow: "Get In Touch",

      title: "Contact",

      titleAccent: "Us",

      desc: "Visit our facility, reach us by phone or email, and connect with Your Brand on social media.",

    },

    intro: "We welcome you to experience Your Gym in person. Our team is available to answer questions about membership, programs, and facility access.",

    address: "Your Address, City, State 00000",

    phone: "Your Number",

    email: "Your Email",

    hours: [

      { day: "Monday – Friday", time: "Open 24 Hours" },

      { day: "Saturday – Sunday", time: "5:00 AM – 11:00 PM" },

    ],

    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.003693!3d40.713129!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a23e28c1031%3A0x86a6fa375f5e9c2!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus",

    actions: [

      { text: "Call Now", href: "tel:+10000000000", primary: true },

      { text: "Email Us", href: "mailto:youremail@example.com", primary: false },

      { text: "View Membership", href: "pricing.html", primary: false },

    ],

  },



  // ─────────────────────────────────────────────────────────────

  // SOCIAL LINKS

  // ─────────────────────────────────────────────────────────────

  social: {

    instagram: "#",

    facebook: "#",

    twitter: "#",

    youtube: "#",

    linkedin: "#",

  },



  // ─────────────────────────────────────────────────────────────

  // CTA BANNERS

  // ─────────────────────────────────────────────────────────────

  cta: {

    primary: {

      eyebrow: "Ready to Transform?",

      title: "Your Journey",

      titleAccent: "Starts Now",

      text: "Join thousands who chose excellence. Limited founding memberships available.",

      button: { text: "Become a Member", href: "pricing.html" },

    },

  },



  // ─────────────────────────────────────────────────────────────

  // FOOTER

  // ─────────────────────────────────────────────────────────────

  footer: {

    description: "Your Brand — where luxury meets performance. The definitive destination for elite fitness.",

    quickLinks: [

      { label: "Programs", href: "programs.html" },

      { label: "Gallery", href: "gallery.html" },

      { label: "Pricing", href: "pricing.html" },

      { label: "Contact", href: "contact.html" },

    ],

  },

};


