import { Brand, Product, SellerProfile } from "@/lib/types";

type ProductSeedItem = {
  brandSlug: string;
  name: string;
  sellerId?: string;
  department?: "menswear" | "womenswear" | "unisex";
  category?: string;
  price: number;
  size: string;
  condition: string;
  year: number;
  collection: string;
  season: string;
  description?: string;
  archiveInfo?: string;
  palette?: [string, string, string];
  image?: string;
  gallery?: string[];
};

export const brands: Brand[] = [
  {
    slug: "balenciaga",
    name: "Balenciaga",
    founded: "1919",
    headline: "Cristobal rigor meets Demna disruption.",
    story: [
      "Founded by Cristobal Balenciaga, the house became a benchmark for sculptural precision and couture engineering.",
      "Demna's era reframed Balenciaga as a cultural signal system, merging luxury with anti-fashion irony, oversized utility, and internet-age tension.",
      "Today its archive matters because it records a shift where street, tailoring, and spectacle collapsed into one aggressive new fashion language."
    ],
    collections: ["Fall 2016 debut by Demna", "Triple S era", "Political Campaign graphics", "Hourglass tailoring"],
    icons: ["Knife boots", "Swing puffer", "Campaign hoodie", "Cocoon coats"],
    impact: "Balenciaga normalized exaggerated volume, corporate graphics, and luxury as cultural commentary."
  },
  {
    slug: "vetements",
    name: "Vetements",
    founded: "2014",
    headline: "Collective subversion and post-streetwear radicalism.",
    story: [
      "Vetements emerged from a Paris collective interested in re-cutting ordinary garments until they felt illicit, awkward, and desirable.",
      "The brand turned DHL tees, deconstructed denim, and exaggerated shoulders into artifacts of a new underground luxury.",
      "Its archive captures the moment fashion stopped separating irony from aspiration."
    ],
    collections: ["Spring 2016 breakout", "DHL capsule", "Titanic hoodie cycle", "Reworked tailoring projects"],
    icons: ["Sexual Fantasies hoodie", "DHL tee", "Reworked jeans", "Convertible bomber"],
    impact: "Vetements shifted fashion toward subcultural remix, hyper-scaled silhouettes, and object-level meme literacy."
  },
  {
    slug: "saint-laurent",
    name: "Saint Laurent",
    founded: "1961",
    headline: "Rock formalism from Yves to Hedi.",
    story: [
      "Yves Saint Laurent defined modern wardrobe codes by relocating couture elegance into ready-to-wear desire.",
      "Hedi Slimane's tenure sharpened the house into a lean monochrome fantasy driven by music, youth, and razor-slim tailoring.",
      "Its archive remains essential because it proves minimal black tailoring can still feel volatile and cultural."
    ],
    collections: ["Paris skinny tailoring era", "Grunge references", "Leather and lame nights", "Music-driven menswear"],
    icons: ["L17 leather jacket", "Wyatt boots", "skinny tuxedo", "striped lurex pieces"],
    impact: "Saint Laurent distilled rebellious elegance into a uniform still echoed across menswear and womenswear."
  },
  {
    slug: "maison-margiela",
    name: "Maison Margiela",
    founded: "1988",
    headline: "Anonymity, deconstruction, and intellectual luxury.",
    story: [
      "Martin Margiela dismantled the logic of luxury by exposing linings, seams, and the system behind garments.",
      "Maison Margiela made absence itself into branding through blank labels, anonymity, and conceptual repetition.",
      "Its archive continues to matter because contemporary deconstruction still borrows from its original rigour."
    ],
    collections: ["Replica program", "Artisanal line", "Tabi evolutions", "Oversized deconstruction"],
    icons: ["Tabi boots", "inside-out knit", "Replica jackets", "paint-splatter denim"],
    impact: "Maison Margiela taught fashion to treat process, memory, and incompletion as luxury values."
  },
  {
    slug: "helmut-lang",
    name: "Helmut Lang",
    founded: "1986",
    headline: "Industrial minimalism with emotional charge.",
    story: [
      "Helmut Lang made late-90s modernism feel exacting, sensual, and stripped of anything ornamental.",
      "Harness details, technical fabrics, and utilitarian sharpness built a blueprint for disciplined minimal fashion.",
      "The archive endures because so much contemporary minimalism still chases Lang's precision."
    ],
    collections: ["Late 90s harness years", "Taxi and billboard campaigns", "military tailoring", "technical denim"],
    icons: ["bondage straps", "painted denim", "sharp bombers", "minimal car coats"],
    impact: "Helmut Lang made function feel erotic and turned minimalism into a strong visual ideology."
  },
  {
    slug: "vivienne-westwood",
    name: "Vivienne Westwood",
    founded: "1971",
    headline: "Punk romanticism with aristocratic distortion.",
    story: [
      "Vivienne Westwood translated London punk into a fashion language that mixed rebellion, tailoring, and historical quotation.",
      "The house made corsetry, orb insignia, asymmetric cuts, and politicized attitude feel collectible across generations.",
      "Its archive matters because it turns anti-establishment energy into some of fashion's most recognizable silhouettes."
    ],
    collections: ["Punk and Pirate years", "Orb insignia era", "Anglomania period", "archival jersey and tailoring"],
    icons: ["orb hoodies", "pirate boots", "corsets", "graphic shirting"],
    impact: "Vivienne Westwood connected punk, historical costume, and luxury subversion in a way still echoed across fashion."
  },
  {
    slug: "number-nine",
    name: "Number Nine",
    founded: "1996",
    headline: "Takahiromiyashita youth melancholy and cult graphic memory.",
    story: [
      "Number Nine built a cult archive by translating music obsession, adolescent damage, and collector-level scarcity into garments with emotional charge.",
      "Skull motifs, school references, washed fleece, and distressed detailing turned everyday silhouettes into deeply codified grails.",
      "Its archive matters because it captured a softer, more intimate side of Japanese menswear mythology without losing subcultural edge."
    ],
    collections: ["School of Visual Comedy", "Touch Me I'm Sick", "Night Crawler", "Pain"],
    icons: ["school hoodies", "skull graphics", "patched denim", "music-reference fleece"],
    impact: "Number Nine shaped an entire generation of archive collecting around rarity, narrative, and emotionally loaded graphics."
  },
  {
    slug: "rick-owens",
    name: "Rick Owens",
    founded: "1994",
    headline: "Brutalist glamour and athletic dystopia.",
    story: [
      "Rick Owens fused draped severity, monumental footwear, and a distinctly brutal kind of elegance into one of fashion's most recognizable signatures.",
      "The label's sneaker archive became especially important as oversized proportions and industrial sole units redefined luxury casualwear.",
      "Its archive remains central because contemporary dark minimalism still borrows from Owens' architecture, materials, and attitude."
    ],
    collections: ["Geobasket era", "DRKSHDW expansion", "Mastodon", "Fogachine"],
    icons: ["Geobaskets", "Ramones", "draped leathers", "jumbo lace footwear"],
    impact: "Rick Owens transformed aggressive proportion and dark glamour into a complete lifestyle language for fashion outsiders."
  },
  {
    slug: "chanel",
    name: "Chanel",
    founded: "1910",
    headline: "House codes reframed through collectible object design.",
    story: [
      "Chanel's modern archive extends beyond tweed and quilting into a broader language of luxury objects, travel pieces, and coded accessories.",
      "Seasonal novelty bags and graffiti-inflected accessories from the 2010s now read as some of the house's most collectible contemporary archive items.",
      "Its archive matters because even its more playful objects carry the tension between permanence, branding, and cultural visibility."
    ],
    collections: ["Cambon era", "Act I", "travel objects", "graffiti accessories"],
    icons: ["graffiti backpacks", "quilted vanity cases", "chain accessories", "seasonal logo objects"],
    impact: "Chanel proved heritage luxury can still produce collectible contemporary accessories without losing house recognition."
  },
  {
    slug: "jeremy-scott-x-adidas",
    name: "Jeremy Scott x adidas",
    founded: "2003",
    headline: "Pop maximalism turned into collectible sneaker theater.",
    story: [
      "Jeremy Scott's partnership with adidas made sneaker design absurd, plush, cartoonish, and instantly recognizable at a time when most sportswear still played it safe.",
      "Bear-tongue high-tops, wings, and fluorescent fantasy palettes became icons of a louder, more playful internet-era fashion culture.",
      "The archive matters because it captured a maximalist pop moment that still feels radically unlike today's cleaner sneaker market."
    ],
    collections: ["JS Wings", "Bear series", "Flower Power", "Toy couture footwear"],
    icons: ["bear sneakers", "winged high-tops", "plush tongues", "fluorescent colorways"],
    impact: "Jeremy Scott x adidas made novelty footwear collectible and gave fashion-sneaker culture one of its boldest visual extremes."
  }
];

export const sellerProfiles: SellerProfile[] = [
  {
    id: "seller-01",
    slug: "atelier-mercer",
    name: "Atelier Mercer",
    handle: "@ateliermercer",
    location: "Paris",
    joinedYear: 2021,
    rating: 4.9,
    reviews: 18,
    followers: 214,
    transactions: 37,
    bio: "Focused on post-2014 Paris archive with strong footwear and outerwear selection.",
    specialties: ["Balenciaga", "Saint Laurent", "Footwear"],
    privacy: {
      favoritesPublic: true,
      purchasesPublic: true
    }
  },
  {
    id: "seller-02",
    slug: "void-index",
    name: "Void Index",
    handle: "@voidindex",
    location: "Berlin",
    joinedYear: 2020,
    rating: 4.8,
    reviews: 11,
    followers: 163,
    transactions: 24,
    bio: "Collects conceptual sneakers, Margiela oddities, and severe black tailoring.",
    specialties: ["Maison Margiela", "Helmut Lang", "Sneakers"],
    privacy: {
      favoritesPublic: false,
      purchasesPublic: true
    }
  },
  {
    id: "seller-03",
    slug: "terminal-rack",
    name: "Terminal Rack",
    handle: "@terminalrack",
    location: "Antwerp",
    joinedYear: 2022,
    rating: 5,
    reviews: 9,
    followers: 127,
    transactions: 16,
    bio: "Private rack of archive essentials with an emphasis on cleaner, wearable grails.",
    specialties: ["Saint Laurent", "Vivienne Westwood", "Knitwear"],
    privacy: {
      favoritesPublic: true,
      purchasesPublic: false
    }
  },
  {
    id: "seller-04",
    slug: "district-seven",
    name: "District Seven",
    handle: "@districtseven",
    location: "Tokyo",
    joinedYear: 2019,
    rating: 4.7,
    reviews: 23,
    followers: 301,
    transactions: 49,
    bio: "Archive pieces sourced with a bias toward graphic tension, washed color, and rare footwear.",
    specialties: ["Balenciaga", "Vetements", "Outerwear"],
    privacy: {
      favoritesPublic: false,
      purchasesPublic: false
    }
  },
  {
    id: "seller-05",
    slug: "soft-violence",
    name: "Soft Violence",
    handle: "@softviolence",
    location: "London",
    joinedYear: 2023,
    rating: 4.9,
    reviews: 7,
    followers: 88,
    transactions: 12,
    bio: "A smaller archive room focused on collectible contemporary silhouettes and emotional color.",
    specialties: ["Vivienne Westwood", "Maison Margiela", "Jersey"],
    privacy: {
      favoritesPublic: true,
      purchasesPublic: true
    }
  },
  {
    id: "seller-06",
    slug: "mono-service",
    name: "Mono Service",
    handle: "@monoservice",
    location: "New York",
    joinedYear: 2021,
    rating: 4.6,
    reviews: 15,
    followers: 176,
    transactions: 29,
    bio: "Specializes in quietly strong essentials, polished condition notes, and accurate sizing.",
    specialties: ["Helmut Lang", "Saint Laurent", "Tailoring"],
    privacy: {
      favoritesPublic: false,
      purchasesPublic: true
    }
  }
];

function inferDepartment(name: string, size: string): "menswear" | "womenswear" | "unisex" {
  const normalizedName = name.toLowerCase();

  if (normalizedName.includes("tabi") || normalizedName.includes("heel") || normalizedName.includes("dress") || normalizedName.includes("skirt") || normalizedName.includes("corset")) {
    return "womenswear";
  }

  if (["39", "40", "41", "42", "43"].includes(size) && (normalizedName.includes("sneaker") || normalizedName.includes("runner") || normalizedName.includes("boot") || normalizedName.includes("trainer"))) {
    return "unisex";
  }

  return "menswear";
}

function inferCategory(name: string) {
  const normalizedName = name.toLowerCase();

  if (normalizedName.includes("hoodie")) return "Sweatshirts & Hoodies";
  if (normalizedName.includes("tee")) return "Short Sleeve T-Shirts";
  if (normalizedName.includes("trouser")) return "Formal Trousers";
  if (normalizedName.includes("cardigan") || normalizedName.includes("knit")) return "Sweaters & Knitwear";
  if (normalizedName.includes("coat")) return "Coats";
  if (normalizedName.includes("puffer") || normalizedName.includes("bomber") || normalizedName.includes("blazer") || normalizedName.includes("jacket")) return "Jackets";
  if (normalizedName.includes("denim") || normalizedName.includes("jeans")) return "Denim";
  if (normalizedName.includes("boot")) return "Boots";
  if (normalizedName.includes("runner") || normalizedName.includes("trainer") || normalizedName.includes("sneaker")) return "Sneakers";
  return "Archive Objects";
}

const productSeed: ProductSeedItem[] = [
  {
    brandSlug: "balenciaga",
    name: "Track Runner Blue Fade",
    department: "unisex",
    category: "Sneakers",
    price: 1080,
    size: "43",
    condition: "Very Good",
    year: 2020,
    collection: "Track Series",
    season: "FW20",
    image: "/balenciaga-track-blue-enhanced.png",
    gallery: ["/balenciaga-track-blue-enhanced.png"],
    description:
      "Washed cobalt Track runners with heavy wear at the sole and toe, selected for the way Balenciaga turned performance footwear into a brutalist luxury object.",
    archiveInfo:
      "This pair documents the late-stage Track language where technical layering, oversized tooling, and deliberate distressing became part of Balenciaga's post-sneaker archive vocabulary.",
    palette: ["#efefef", "#4757a5", "#121630"] as [string, string, string]
  },
  {
    brandSlug: "balenciaga",
    name: "Graffiti Crest Zip Hoodie",
    department: "menswear",
    category: "Sweatshirts & Hoodies",
    price: 1640,
    size: "L",
    condition: "Excellent",
    year: 2021,
    collection: "Graffiti Atelier",
    season: "SS21",
    image: "/balenciaga-graffiti-crest-hoodie.jpg",
    gallery: ["/balenciaga-graffiti-crest-hoodie.jpg", "/balenciaga-graffiti-crest-hoodie.jpg", "/balenciaga-graffiti-crest-hoodie.jpg"],
    description:
      "Airbrushed turquoise zip hoodie with chaotic black tagging and heraldic crest embroidery, carrying the graffiti-heavy anti-polish attitude of Demna-era Balenciaga.",
    archiveInfo:
      "Catalogued as a strong Demna-era graphic piece, this hoodie fuses street vandalism codes with souvenir-style insignia and luxury finishing, a tension central to modern Balenciaga.",
    palette: ["#e6fafb", "#3db6c9", "#17272d"] as [string, string, string]
  },
  {
    brandSlug: "saint-laurent",
    name: "Court Classic High Blue",
    department: "unisex",
    category: "Sneakers",
    price: 890,
    size: "42",
    condition: "Good",
    year: 2014,
    collection: "Paris Court",
    season: "SS14",
    image: "/ysl-blue-high-enhanced.png",
    gallery: ["/ysl-blue-high-enhanced.png"],
    description:
      "Electric blue Saint Laurent high-tops with padded tongue and cream laces, capturing the sleek music-scene energy of Hedi-era Paris footwear.",
    archiveInfo:
      "This pair sits inside the Hedi Slimane Saint Laurent universe where slim silhouettes, saturated color, and vintage sneaker cues were refined into a cleaner rock-luxury uniform.",
    palette: ["#f7f7f3", "#255fdb", "#11151f"] as [string, string, string]
  },
  {
    brandSlug: "balenciaga",
    name: "Runner 2 Silver Black",
    department: "unisex",
    category: "Sneakers",
    price: 1240,
    size: "42",
    condition: "Excellent",
    year: 2021,
    collection: "Runner Lab",
    season: "FW21",
    image: "/balenciaga-runner-silver-black.png",
    gallery: ["/balenciaga-runner-silver-black.png"],
    description:
      "Black and silver layered runner with oversized lacing and technical cage detailing, pulled from the post-Track Balenciaga footwear language.",
    palette: ["#f4f4f1", "#878787", "#101010"] as [string, string, string]
  },
  {
    brandSlug: "maison-margiela",
    name: "Canvas Future Hi Contrast",
    department: "unisex",
    category: "Sneakers",
    price: 960,
    size: "41",
    condition: "Very Good",
    year: 2016,
    collection: "Future Series",
    season: "SS16",
    image: "/maison-margiela-future-topview.png",
    gallery: ["/maison-margiela-future-topview.png"],
    description:
      "High-top Future sneaker in black and white canvas with oversized strap and sculpted sole edge, carrying the experimental ease of Margiela footwear.",
    palette: ["#f6f6f3", "#b9b9b6", "#111111"] as [string, string, string]
  },
  {
    brandSlug: "vivienne-westwood",
    name: "Orb Tie-Dye Zip Hoodie",
    department: "menswear",
    category: "Sweatshirts & Hoodies",
    price: 740,
    size: "M",
    condition: "Excellent",
    year: 2022,
    collection: "Orb Casual",
    season: "SS22",
    image: "/vivienne-westwood-hoodie-front.png",
    gallery: ["/vivienne-westwood-hoodie-front.png"],
    description:
      "Chartreuse tie-dye zip hoodie with discreet orb embroidery and washed color bloom, balancing Westwood's punk energy with relaxed everyday proportions.",
    palette: ["#f2f8d2", "#b6d44d", "#5f7f34"] as [string, string, string]
  },
  {
    brandSlug: "maison-margiela",
    name: "Future Metallic Blue",
    department: "unisex",
    category: "Sneakers",
    price: 1120,
    size: "40",
    condition: "Good",
    year: 2014,
    collection: "Future Archive",
    season: "FW14",
    image: "/maison-margiela-future-blue.png",
    gallery: ["/maison-margiela-future-blue.png"],
    description:
      "Metallic blue Future high-top with padded tongue and sculptural strap construction, emblematic of the more futuristic side of the Margiela sneaker archive.",
    palette: ["#f5f5f2", "#7080aa", "#1b2340"] as [string, string, string]
  },
  { brandSlug: "balenciaga", name: "Shrunken Campaign Hoodie", price: 790, size: "M", condition: "Excellent", year: 2018, collection: "Political Campaign", season: "FW18" },
  { brandSlug: "balenciaga", name: "Opera Tailored Coat", price: 2400, size: "48", condition: "Very Good", year: 2017, collection: "Hourglass Atelier", season: "FW17" },
  { brandSlug: "balenciaga", name: "Triple S Distressed Runner", price: 920, size: "43", condition: "Good", year: 2018, collection: "Footwear Lab", season: "SS18" },
  { brandSlug: "balenciaga", name: "Cocoon Nylon Puffer", price: 1850, size: "L", condition: "Excellent", year: 2019, collection: "Volume Study", season: "FW19" },
  { brandSlug: "vetements", name: "DHL Logo Tee", price: 260, size: "S", condition: "Very Good", year: 2016, collection: "Uniform Remix", season: "SS16" },
  { brandSlug: "vetements", name: "Reworked Split Denim", price: 980, size: "30", condition: "Excellent", year: 2017, collection: "Deconstruction Office", season: "SS17" },
  { brandSlug: "vetements", name: "Titanic Oversized Hoodie", price: 590, size: "L", condition: "Good", year: 2018, collection: "Cinema Capsule", season: "FW18" },
  { brandSlug: "vetements", name: "Convertible Bomber", price: 1320, size: "M", condition: "Excellent", year: 2019, collection: "Hybrid Utility", season: "FW19" },
  { brandSlug: "saint-laurent", name: "L17 Leather Jacket", price: 1945, size: "48", condition: "Excellent", year: 2015, collection: "Paris Leather", season: "FW15" },
  { brandSlug: "saint-laurent", name: "Wyatt Harness Boot", price: 1280, size: "42", condition: "Very Good", year: 2016, collection: "Permanent Icons", season: "FW16" },
  { brandSlug: "saint-laurent", name: "Le Smoking Tuxedo Trouser", price: 380, size: "46", condition: "Excellent", year: 2014, collection: "Monochrome Formal", season: "SS14" },
  { brandSlug: "saint-laurent", name: "Striped Mohair Cardigan", price: 940, size: "M", condition: "Good", year: 2017, collection: "After Hours", season: "FW17" },
  { brandSlug: "maison-margiela", name: "Replica German Trainer", price: 480, size: "42", condition: "Very Good", year: 2015, collection: "Replica", season: "SS15" },
  { brandSlug: "maison-margiela", name: "Inside-Out Wool Knit", price: 575, size: "M", condition: "Excellent", year: 2018, collection: "Anatomy Study", season: "FW18" },
  { brandSlug: "maison-margiela", name: "Tabi Ankle Boot", price: 1380, size: "39", condition: "Excellent", year: 2019, collection: "Tabi Continuum", season: "FW19" },
  { brandSlug: "maison-margiela", name: "Paint Splatter Denim", price: 860, size: "31", condition: "Good", year: 2020, collection: "Artisanal Echo", season: "SS20" },
  { brandSlug: "helmut-lang", name: "Harness Strap Blazer", price: 745, size: "48", condition: "Excellent", year: 2014, collection: "Industrial Tailoring", season: "FW14" },
  { brandSlug: "helmut-lang", name: "Painted Black Denim", price: 620, size: "30", condition: "Very Good", year: 2016, collection: "Surface Treatment", season: "SS16" },
  { brandSlug: "helmut-lang", name: "Technical Flight Bomber", price: 1280, size: "M", condition: "Excellent", year: 2017, collection: "Utility Line", season: "FW17" },
  { brandSlug: "helmut-lang", name: "Minimal Car Coat", price: 1540, size: "50", condition: "Very Good", year: 2019, collection: "Urban Precision", season: "FW19" },
  { brandSlug: "balenciaga", name: "Knife Heel Stretch Boot", price: 1420, size: "39", condition: "Excellent", year: 2020, collection: "Sculpted Footwear", season: "SS20" },
  { brandSlug: "vetements", name: "Sexual Fantasies Zip Hoodie", price: 1450, size: "M", condition: "Very Good", year: 2020, collection: "Graphic Provocations", season: "SS20" },
  {
    brandSlug: "number-nine",
    name: "School of Visual Comedy Skull Hoodie",
    department: "menswear",
    category: "Sweatshirts & Hoodies",
    price: 310,
    size: "M",
    condition: "Good",
    year: 2003,
    collection: "School of Visual Comedy",
    season: "FW03",
    image: "/number-nine-school-hoodie.jpg",
    gallery: ["/number-nine-school-hoodie.jpg"],
    description:
      "Faded charcoal pullover hoodie with circular skull crest graphic from Number Nine's School of Visual Comedy period, carrying the soft-worn, music-driven melancholy that defines early 2000s archive grails.",
    archiveInfo:
      "This hoodie represents one of Number Nine's most collectible graphic languages: school insignia recoded as cult iconography, with washed fleece and slight distortion adding to its emotional, lived-in appeal.",
    palette: ["#f1f1ee", "#4c4c4e", "#181818"]
  },
  {
    brandSlug: "vetements",
    name: "KISS Tour Zip Hoodie",
    department: "menswear",
    category: "Sweatshirts & Hoodies",
    price: 640,
    size: "S",
    condition: "Very Good",
    year: 2018,
    collection: "Tour Capsule",
    season: "FW18",
    image: "/vetements-kiss-zip-hoodie.jpg",
    gallery: ["/vetements-kiss-zip-hoodie.jpg"],
    description:
      "Black Vetements zip hoodie printed with KISS tour-style imagery, balancing worn concert-merch energy with the oversized, post-ironic proportion that made the label collectible.",
    archiveInfo:
      "Music-merch references were a key part of Vetements' archive vocabulary, turning mass-culture nostalgia into luxury streetwear with deliberate abrasion and subcultural overstatement.",
    palette: ["#f5f5f2", "#3c3b3d", "#121212"]
  },
  {
    brandSlug: "jeremy-scott-x-adidas",
    name: "Flower Power Bear Sneakers",
    department: "unisex",
    category: "Sneakers",
    price: 470,
    size: "39",
    condition: "Very Good",
    year: 2013,
    collection: "Flower Power",
    season: "SS13",
    image: "/jeremy-scott-adidas-flower-power-bear-sneakers.jpg",
    gallery: ["/jeremy-scott-adidas-flower-power-bear-sneakers.jpg"],
    description:
      "Neon teddy-bear Jeremy Scott x adidas high-tops in floral plush, one of the most theatrical novelty sneakers of the 2010s.",
    archiveInfo:
      "This pair sits inside the louder edge of collectible sneaker culture, where Jeremy Scott made cartoon excess, plush fabrication, and pop surrealism feel as desirable as any luxury collaboration.",
    palette: ["#fffce4", "#d7ec2f", "#f0558d"]
  },
  {
    brandSlug: "rick-owens",
    name: "Fogachine Jumbo Ramones Carnelian",
    department: "unisex",
    category: "Sneakers",
    price: 380,
    size: "42",
    condition: "Good",
    year: 2022,
    collection: "Fogachine",
    season: "SS22",
    image: "/rick-owens-fogachine-jumbo-ramones.jpg",
    gallery: ["/rick-owens-fogachine-jumbo-ramones.jpg"],
    description:
      "Carnelian red Jumbo Ramones with oversized cream laces and heavily worn toe caps, pulled from the more exaggerated SS22 Rick Owens footwear language.",
    archiveInfo:
      "Fogachine pushed Owens' sneaker proportions further through jumbo lacing and swollen geometry, making even a familiar Ramones base feel more alien and archive-worthy.",
    palette: ["#f5f0eb", "#8e2c34", "#241313"]
  },
  {
    brandSlug: "vivienne-westwood",
    name: "Art Lover Canvas Backpack",
    department: "womenswear",
    category: "Bags & Luggage",
    price: 340,
    size: "OS",
    condition: "Very Good",
    year: 2012,
    collection: "Art Lover",
    season: "SS12",
    image: "/vivienne-westwood-art-lover-backpack.jpg",
    gallery: ["/vivienne-westwood-art-lover-backpack.jpg"],
    description:
      "Off-white Vivienne Westwood backpack covered in patches, charms, and playful archive insignia, turning a simple utility shape into a collectible accessory object.",
    archiveInfo:
      "This bag reflects Westwood's talent for mixing punk irreverence with emblematic branding, where accessories become personalized, almost scrapbook-like archive pieces.",
    palette: ["#faf6ee", "#d0b79d", "#2f2331"]
  },
  {
    brandSlug: "chanel",
    name: "Act I Graffiti Backpack",
    department: "womenswear",
    category: "Bags & Luggage",
    price: 1920,
    size: "OS",
    condition: "Excellent",
    year: 2014,
    collection: "Act I Graffiti",
    season: "FW14",
    image: "/chanel-act-one-graffiti-backpack.jpg",
    gallery: ["/chanel-act-one-graffiti-backpack.jpg"],
    description:
      "Soft grey Chanel graffiti backpack with oversized double-C motif, weathered tag, chain detail, and rope accents from the house's collectible 2014-2015 accessory cycle.",
    archiveInfo:
      "Graffiti-era Chanel accessories marked a rare collision between luxury travel object, logo distortion, and street-sourced visual language, making pieces like this especially strong archive artifacts.",
    palette: ["#f1eeea", "#9e9388", "#4a403c"]
  }
];

export const products: Product[] = productSeed
  .filter((item) => Boolean(item.image || item.gallery?.length))
  .map(({ brandSlug, sellerId, name, department, category, price, size, condition, year, collection, season, description, archiveInfo, palette, image, gallery }, index) => ({
    id: `item-${index + 1}`,
    slug: `${brandSlug}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
    name,
    brand: brands.find((item) => item.slug === brandSlug)?.name ?? brandSlug,
    sellerId: sellerId ?? sellerProfiles[index % sellerProfiles.length].id,
    department: department ?? inferDepartment(name, size),
    category: category ?? inferCategory(name),
    price,
    size,
    condition,
    year,
    collection,
    season,
    description:
      description ??
      "Selected for its silhouette, cultural relevance, and preservation of the era's most influential archive codes.",
    archiveInfo:
      archiveInfo ??
      "This piece is catalogued for the way it crystallizes a turning point in contemporary fashion: oversized proportion, coded branding, and the tension between luxury refinement and social realism.",
    palette:
      palette ??
      (index % 4 === 0
        ? ["#f5f5f2", "#b7b7b2", "#0f0f10"]
        : index % 4 === 1
          ? ["#d9d9d6", "#7f7f7a", "#171717"]
          : index % 4 === 2
            ? ["#efefec", "#a8a8a3", "#111114"]
            : ["#ffffff", "#94948f", "#191919"]),
    image,
    gallery
  }));

export const timelineYears = [2014, 2015, 2016, 2017, 2018, 2019, 2020];

export const featuredBrandSlugs = ["balenciaga", "vetements", "saint-laurent", "maison-margiela", "helmut-lang"];
