export const client = {
  // Business Details
  name: "Langham Landscapes and Paving",
  tagline: "Landscaping | Paving",
  description: "Professional landscaping & paving services in Worthing, West Sussex.",
  category: "Landscaping & Paving",
  yearEstablished: "2018",

  // Contact
  phone: "07495 331004",
  email: "info@langhamlandscapesandpaving.co.uk",
  website: "",

  // Location
  address: "Worthing",
  city: "Worthing",
  county: "West Sussex",
  postcode: "",
  basedIn: "Worthing, West Sussex",

  // People
  founderName: "Neil",
  founderSurname: "Gibson",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "20",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Paving & Patios", description: "Beautiful block paving, natural stone and porcelain patio installations.", icon: "wall" },
    { title: "Fencing & Boundaries", description: "Quality timber fencing, gates and boundary solutions for privacy and security.", icon: "shovel" },
    { title: "Resin Surfacing", description: "Stunning resin bound driveways and pathways — permeable and low maintenance.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio & Fencing" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder (extract real reviews via Chrome MCP separately)
  reviews: [
    { name: "Lucy Austen", rating: 5, text: "I truly cannot thank Bill, his son and amazing team enough. From being very creative when conceptualising the ideas for our front garden and driveways, to the most wonderful perfectionist finish. They have been an absolute pleasure to work with.", date: "November 2025" },
    { name: "Switch Electrical", rating: 5, text: "I have been in the trade 30 years and I can honestly say Bill and his team have an old school work ethic which is rare to find these days. I am very particular because of my experience and rarely do I find trades that I would consider outstanding.", date: "November 2025" },
    { name: "Mark Neal", rating: 5, text: "Wish I could give them 6 stars! The work they've done for us is simply outstanding. Bill and his team took care of every detail in the transformation of our garden. From a space that we don't use to something that we absolutely love.", date: "June 2025" },
    { name: "Rebecca Cunningham", rating: 5, text: "I used Bill and his team to re-lay my patio and path, and to edge the borders. They were outstanding from start to finish, punctual, friendly, quick, clean and tidy. I would recommend them in an instant.", date: "March 2025" },
    { name: "Jessica Ashton", rating: 5, text: "Bill and his team built us a fabulous patio on the beach. They were so knowledgeable about the drainage, and gave us some great advice. From start to finish they have all been incredible and I can't recommend them highly enough!", date: "April 2025" },
    { name: "Scott Howes", rating: 5, text: "We found Bill on Google and from his first visit to the end of our project, we can't speak highly enough of him and his team. We had very specific and detailed plans for our back garden and Bill met all our expectations.", date: "March 2024" },
    { name: "Keith Chamberlain", rating: 5, text: "Bill and his team were a pleasure to work with: professional, helpful, cheerful and approachable. Excellent job and we are delighted with our new patio, step and paving. I have no hesitation in recommending him.", date: "March 2023" },
    { name: "John K", rating: 5, text: "Bill and his team were fantastic from start to finish. Bill is very responsive, professional and knowledgeable. He listened to what we wanted and provided advice and options, and the final result was better than we imagined.", date: "March 2022" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Langham Landscapes and Paving | Landscaping & Paving in Worthing",
    description: "Professional landscaping & paving in Worthing, West Sussex. 5-star rated with 20 Google reviews. Call for a free quote.",
  },
};
