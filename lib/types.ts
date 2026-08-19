export type SourceKind = "photo" | "video";

export type ConditionGrade = "new" | "like_new" | "good" | "fair" | "poor";

export type Category =
  | "Elektronika"
  | "Moda"
  | "Dom"
  | "Sport"
  | "Motoryzacja"
  | "Kolekcje"
  | "Książki"
  | "Dzieci"
  | "Inne";

export type BoundingBox = { x: number; y: number; w: number; h: number };

export type DetectedItem = {
  id: string;
  name: string;
  brand: string | null;
  model: string | null;
  category: Category;
  condition: string;
  conditionGrade: ConditionGrade;
  confidence: number;
  estimatedMinPln: number;
  estimatedMaxPln: number;
  searchQuery: string;
  notes: string | null;
  box: BoundingBox;
};

export type MarketplaceId = "olx" | "allegro" | "vinted" | "facebook" | "ebay";

export type Listing = {
  id: string;
  marketplace: MarketplaceId;
  title: string;
  pricePln: number | null;
  currency: string;
  url: string;
  imageUrl: string | null;
  location: string | null;
  condition: string | null;
};

export type MarketplaceSearch = {
  marketplace: MarketplaceId;
  label: string;
  url: string;
};

export type ItemOffers = {
  itemId: string;
  listings: Listing[];
  searches: MarketplaceSearch[];
  stats: {
    count: number;
    minPln: number | null;
    medianPln: number | null;
    maxPln: number | null;
  };
};

export type ScanResult = {
  id: string;
  sourceKind: SourceKind;
  scene: string;
  imageDataUrl: string | null;
  items: DetectedItem[];
  offers: ItemOffers[];
  createdAt: string;
};
