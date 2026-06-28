export interface BoxTier {
  id: string;
  name: string;
  subName: string;
  retailValue: number;
  originalPrice: number; // original liquidated price (e.g., 49.99)
  price: number; // user price with +$20 added (e.g., 69.99)
  description: string;
  itemCount: string;
  weight: string;
  successRate: string;
  rarityColor: string; // text color or glow color (e.g., 'cyan', 'purple', 'emerald', 'amber')
  glowClass: string; // tailwind classes for neon glows
  borderGlowClass: string;
  iconType: 'small' | 'medium' | 'large' | 'mega';
  typicalItems: string[];
  lootTable: UnboxedItem[];
}

export interface UnboxedItem {
  name: string;
  category: string;
  estimatedValue: number;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  rarityColor: string;
  icon: string; // Lucide icon name or emoji
}

export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  boxTier: string;
  text: string;
  unboxedItem: string;
  likes: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface CartItem {
  tier: BoxTier;
  quantity: number;
}

export interface OrderDetails {
  id: string;
  fullName: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
  country: string;
  cardNumber: string;
  tier: BoxTier;
  timestamp: string;
}
