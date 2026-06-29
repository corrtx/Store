export type Brand = {
  slug: string;
  name: string;
  founded: string;
  headline: string;
  story: string[];
  collections: string[];
  icons: string[];
  impact: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  sellerId: string;
  department: "menswear" | "womenswear" | "unisex";
  category: string;
  price: number;
  size: string;
  condition: string;
  year: number;
  collection: string;
  season: string;
  description: string;
  archiveInfo: string;
  palette: [string, string, string];
  image?: string;
  gallery?: string[];
};

export type SellerProfile = {
  id: string;
  slug: string;
  name: string;
  handle: string;
  location: string;
  joinedYear: number;
  rating: number;
  reviews: number;
  followers: number;
  transactions: number;
  bio: string;
  specialties: string[];
  privacy: {
    favoritesPublic: boolean;
    purchasesPublic: boolean;
  };
};
