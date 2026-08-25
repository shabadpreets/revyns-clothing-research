export type FashionCategory = 
  | "Men's Fashion"
  | "Women's Fashion"
  | "Gender-Neutral"
  | "Explore All";

export type OccasionType =
  | "Casual"
  | "Everyday"
  | "College / School"
  | "Office"
  | "Business"
  | "Dinner"
  | "Party"
  | "Wedding"
  | "Date"
  | "Travel"
  | "Festival"
  | "Formal"
  | "Sports / Active";

export type StyleArchetype =
  | "Minimal"
  | "Classic"
  | "Modern"
  | "Streetwear"
  | "Smart Casual"
  | "Formal"
  | "Sporty"
  | "Relaxed"
  | "Elegant"
  | "Vintage-inspired"
  | "Traditional"
  | "Trendy"
  | "No Preference";

export type FitPreference =
  | "Relaxed"
  | "Regular"
  | "Slim"
  | "Oversized"
  | "No Preference";

export type ColorName =
  | "Black"
  | "White"
  | "Grey"
  | "Navy"
  | "Blue"
  | "Green"
  | "Brown"
  | "Beige"
  | "Red"
  | "Pink"
  | "Purple"
  | "Orange"
  | "Yellow"
  | "No Preference";

export interface StylingPreferences {
  fashionCategory: FashionCategory;
  occasions: OccasionType[];
  styles: StyleArchetype[];
  colors: ColorName[];
  fit: FitPreference;
  additionalNotes?: string;
}

export interface ClothingPieces {
  top: string;
  bottom: string;
  outerwear?: string;
  shoes: string;
  accessories?: string;
}

export interface OutfitRecommendation {
  id: string;
  name: string;
  style: string;
  occasion: string;
  colors: string[];
  colorSwatches: string[]; // hex codes
  items: ClothingPieces;
  explanation: string;
  whyItWorks: string;
  imageUrl: string;
  tags: string[];
  dateSaved?: string;
  collection?: string;
  isCustomized?: boolean;
}

export interface WardrobeItem {
  id: string;
  name: string;
  category: 
    | "T-shirts"
    | "Shirts"
    | "Jeans"
    | "Trousers"
    | "Jackets"
    | "Sweaters"
    | "Dresses"
    | "Skirts"
    | "Shoes"
    | "Accessories"
    | "Other";
  color: string;
  brand?: string;
  imageUrl: string;
  notes?: string;
  dateAdded: string;
}

export interface SavedOutfit extends OutfitRecommendation {
  collection: "Work" | "Casual" | "Travel" | "Party" | "Wedding" | "All" | string;
  dateSaved: string;
}

export interface UserProfile {
  name: string;
  email: string;
  photoUrl?: string;
  isGuest: boolean;
  preferences: StylingPreferences;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: number;
  outfitContext?: string;
  suggestedActions?: string[];
}

export interface ColorPalette {
  id: string;
  name: string;
  colors: { hex: string; name: string }[];
  occasion: string;
  style: string;
  description: string;
  exampleOutfit: string;
  previewImage: string;
}

export interface StyleCategoryInfo {
  id: string;
  name: StyleArchetype;
  description: string;
  imageUrl: string;
  keyElements: string[];
  recommendedOccasions: string[];
  exampleItems: ClothingPieces;
}
