import { BoxTier, Review, FAQItem } from './types';

export const BOX_TIERS: BoxTier[] = [
  {
    id: 'tier-1',
    name: 'Aether Standard Box',
    subName: 'Amazon Liquidated Tech & Gadget Assortment',
    retailValue: 180,
    originalPrice: 39.99,
    price: 59.99, // Added $20
    description: 'Perfect for tech enthusiasts and casual mystery lovers. Contains direct warehouse-liquidated smart devices, portable audio accessories, and trendy consumer gadgets.',
    itemCount: '3 - 5 Premium Items',
    weight: 'Approx. 4.8 lbs',
    successRate: '98.4%',
    rarityColor: 'text-cyan-400',
    glowClass: 'shadow-[0_0_20px_rgba(34,211,238,0.35)] bg-cyan-950/20 border-cyan-500/50',
    borderGlowClass: 'from-cyan-500 via-cyan-400 to-transparent',
    iconType: 'small',
    typicalItems: ['Wireless Earbuds', 'Smart Fitness Tracker', 'Magnetic Power Bank', 'RGB Desk Accessory', 'Mini Bluetooth Speaker'],
    lootTable: [
      { name: 'SoundAether Pro Earbuds', category: 'Audio', estimatedValue: 59.99, rarity: 'Rare', rarityColor: 'text-cyan-400', icon: 'Headphones' },
      { name: 'FitPulse Smart Band v4', category: 'Wearables', estimatedValue: 45.00, rarity: 'Common', rarityColor: 'text-slate-400', icon: 'Watch' },
      { name: 'MagGlow 15W Power Bank', category: 'Power', estimatedValue: 34.99, rarity: 'Common', rarityColor: 'text-slate-400', icon: 'BatteryCharging' },
      { name: 'AeroCopter Mini Drone', category: 'Gadget', estimatedValue: 49.99, rarity: 'Rare', rarityColor: 'text-cyan-400', icon: 'Plane' },
      { name: 'LuminaRGB Desk Light Bar', category: 'Smart Home', estimatedValue: 29.99, rarity: 'Common', rarityColor: 'text-slate-400', icon: 'Lightbulb' }
    ]
  },
  {
    id: 'tier-2',
    name: 'Nova Pro Liquidated Box',
    subName: 'High-Demand Electronics & Gaming Overstock',
    retailValue: 350,
    originalPrice: 69.99,
    price: 89.99, // Added $20
    description: 'An exceptional haul featuring high-demand desktop hardware, advanced portable entertainment, smart home automation, and professional streaming gear.',
    itemCount: '6 - 10 High-Value Items',
    weight: 'Approx. 11.2 lbs',
    successRate: '99.1%',
    rarityColor: 'text-purple-400',
    glowClass: 'shadow-[0_0_20px_rgba(192,132,252,0.35)] bg-purple-950/20 border-purple-500/50',
    borderGlowClass: 'from-purple-500 via-fuchsia-400 to-transparent',
    iconType: 'medium',
    typicalItems: ['Mechanical Gaming Keyboard', '1080p Action Camera', 'Gaming Headset with Mic', 'Smart Home Security Cam', 'Digital Drawing Pad'],
    lootTable: [
      { name: 'HexKey RGB Mechanical Keyboard', category: 'Gaming', estimatedValue: 89.99, rarity: 'Epic', rarityColor: 'text-purple-400', icon: 'Keyboard' },
      { name: 'ApexShot 4K Action Camera', category: 'Camera', estimatedValue: 79.99, rarity: 'Rare', rarityColor: 'text-cyan-400', icon: 'Camera' },
      { name: 'NovaSurround 7.1 Headset', category: 'Audio', estimatedValue: 69.99, rarity: 'Rare', rarityColor: 'text-cyan-400', icon: 'Headphones' },
      { name: 'EyeGuard Pro Smart Camera', category: 'Security', estimatedValue: 59.99, rarity: 'Common', rarityColor: 'text-slate-400', icon: 'Video' },
      { name: 'FlowTouch Digital Art Tablet', category: 'Design', estimatedValue: 75.00, rarity: 'Epic', rarityColor: 'text-purple-400', icon: 'PenTool' },
      { name: 'ThermoSense Smart Thermostat', category: 'Smart Home', estimatedValue: 89.00, rarity: 'Epic', rarityColor: 'text-purple-400', icon: 'Thermometer' }
    ]
  },
  {
    id: 'tier-3',
    name: 'Quantum VIP Cargo Box',
    subName: 'Premium Tech, Laptops & Smart Home Liquidation',
    retailValue: 850,
    originalPrice: 119.99,
    price: 139.99, // Added $20
    description: 'The supreme standard for electronic mystery bundles. Selected from premium warehouse lots containing ultra-low-noise headphones, portable micro PCs, and high-end security nodes.',
    itemCount: '12 - 18 Premium Goods',
    weight: 'Approx. 24.5 lbs',
    successRate: '99.7%',
    rarityColor: 'text-emerald-400',
    glowClass: 'shadow-[0_0_20px_rgba(52,211,153,0.35)] bg-emerald-950/20 border-emerald-500/50',
    borderGlowClass: 'from-emerald-500 via-teal-400 to-transparent',
    iconType: 'large',
    typicalItems: ['Noise-Canceling Over-Ear Headphones', 'Retro Handheld Console v2', 'Intel Celeron Mini PC', 'Full Security NVR Hub', 'WiFi-6 Mesh Router System'],
    lootTable: [
      { name: 'AcousticSilence ANC Headphones', category: 'Audio', estimatedValue: 199.99, rarity: 'Legendary', rarityColor: 'text-amber-400 blink-text', icon: 'Headphones' },
      { name: 'RetroCade OLED Handheld Console', category: 'Gaming', estimatedValue: 129.99, rarity: 'Epic', rarityColor: 'text-purple-400', icon: 'Gamepad2' },
      { name: 'QuantumCore Intel Mini PC', category: 'Computing', estimatedValue: 189.99, rarity: 'Legendary', rarityColor: 'text-amber-400 blink-text', icon: 'Cpu' },
      { name: 'NetSpeed AX3000 Mesh Router', category: 'Networking', estimatedValue: 119.00, rarity: 'Rare', rarityColor: 'text-cyan-400', icon: 'Wifi' },
      { name: 'MultiZone Smart Speaker Set', category: 'Smart Home', estimatedValue: 149.99, rarity: 'Epic', rarityColor: 'text-purple-400', icon: 'Volume2' },
      { name: 'HydroDeep Sonic Toothbrush Kit', category: 'Wellness', estimatedValue: 79.99, rarity: 'Common', rarityColor: 'text-slate-400', icon: 'Sparkles' }
    ]
  },
  {
    id: 'tier-4',
    name: 'Cosmic Ultimate Cargo Pallet',
    subName: 'Complete Overstock Freight Liquidated Lot',
    retailValue: 2200,
    originalPrice: 199.99,
    price: 219.99, // Added $20
    description: 'The ultimate high-return cargo pallet. Direct factory overstock and heavy liquidated lots. Includes large appliances, smart vacuum robots, ultra HD home theatres, and massive workspace hubs.',
    itemCount: '20 - 30 Massive Goods',
    weight: 'Approx. 64.8 lbs (Freight LTL)',
    successRate: '99.9%',
    rarityColor: 'text-amber-400',
    glowClass: 'shadow-[0_0_20px_rgba(251,191,36,0.35)] bg-amber-950/20 border-amber-500/50',
    borderGlowClass: 'from-amber-500 via-yellow-400 to-transparent',
    iconType: 'mega',
    typicalItems: ['Laser-Nav Smart Robot Vacuum', '1080p LED Smart Theater Projector', 'Professional XLR Streaming Mic Bundle', 'Ergonomic Curved Desk Screen', 'Premium Smart Kitchen Appliance'],
    lootTable: [
      { name: 'CleanSweep Laser Robot Vacuum', category: 'Appliances', estimatedValue: 349.99, rarity: 'Legendary', rarityColor: 'text-amber-400 blink-text', icon: 'Home' },
      { name: 'AetherView 4K Projector Pro', category: 'Home Theater', estimatedValue: 299.99, rarity: 'Legendary', rarityColor: 'text-amber-400 blink-text', icon: 'Tv' },
      { name: 'StudioCast XLR Mic & Arm Bundle', category: 'Audio', estimatedValue: 189.99, rarity: 'Epic', rarityColor: 'text-purple-400', icon: 'Mic' },
      { name: 'UltraSpan 34" Curved Display', category: 'Computing', estimatedValue: 329.99, rarity: 'Legendary', rarityColor: 'text-amber-400 blink-text', icon: 'Monitor' },
      { name: 'ChefBot Intelligent Air Fryer', category: 'Kitchen', estimatedValue: 159.00, rarity: 'Rare', rarityColor: 'text-cyan-400', icon: 'Flame' },
      { name: 'GamerForge Dual Setup Monitor Mount', category: 'Gaming', estimatedValue: 119.99, rarity: 'Common', rarityColor: 'text-slate-400', icon: 'Layers' },
      { name: 'PowerHub 1000W Solar Station', category: 'Power', estimatedValue: 450.00, rarity: 'Legendary', rarityColor: 'text-amber-400 blink-text', icon: 'Zap' }
    ]
  }
];

export const VERIFIED_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Alexander V.',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&h=120&q=80',
    rating: 5,
    date: '2 days ago',
    boxTier: 'Cosmic Ultimate Cargo Pallet ($219.99)',
    text: 'STUNNING unboxing experience! I was highly skeptical about buying a whole liquidation pallet online, but it arrived in a beautifully wrapped shipping crate. Inside was a fully functional $350 Robot Vacuum, a 1080p Smart Projector, a curve gaming monitor mount, and countless premium power banks. Retails easily for $1,800. Unbelievable return!',
    unboxedItem: 'CleanSweep Laser Robot Vacuum + Pro Projector',
    likes: 142
  },
  {
    id: 'rev-2',
    name: 'Kira Thorne',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
    rating: 5,
    date: '4 days ago',
    boxTier: 'Quantum VIP Cargo Box ($139.99)',
    text: 'The glassmorphic scanning feature on this site isn’t just for show—it is an amazing digital shopping trip! I ordered the VIP box and received the ultra noise-cancelling headphones worth $200, an OLED retro console, and a Mesh router kit. My friends are all asking where I got these!',
    unboxedItem: 'AcousticSilence ANC Headphones + Retro Handheld',
    likes: 89
  },
  {
    id: 'rev-3',
    name: 'Marcus Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    rating: 5,
    date: '1 week ago',
    boxTier: 'Nova Pro Liquidated Box ($89.99)',
    text: 'Cyberpunk styling on the shipping page looks insane and the box delivered on all counts. Unboxed a full mechanical keyboard with brown switches, an action cam, and a smart home speaker. Solid $300 value for under $90. Definitely getting the VIP box next time!',
    unboxedItem: 'HexKey Mechanical Keyboard + Action Camera',
    likes: 64
  },
  {
    id: 'rev-4',
    name: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=80',
    rating: 4,
    date: '1 week ago',
    boxTier: 'Aether Standard Box ($59.99)',
    text: 'Very fast delivery. Took only 3 days. Got a nice magnetic charger, a digital watch and Bluetooth earbuds. Everything was brand new in original retail packaging. One minor box dent but item was pristine.',
    unboxedItem: 'SoundAether Pro Earbuds + FitPulse Band',
    likes: 31
  },
  {
    id: 'rev-5',
    name: 'Dax Mercer',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
    rating: 5,
    date: '2 weeks ago',
    boxTier: 'Cosmic Ultimate Cargo Pallet ($219.99)',
    text: 'A massive 60lb crate showed up on my driveway. Best Saturday of my life sorting through the gear. Found a 34" ultra-wide screen, kitchen appliances, and 4 premium smart home sockets. Total retail value of my pallet was $2,120. Incredible markup margins!',
    unboxedItem: 'UltraSpan 34" Curved Display + ChefBot Air Fryer',
    likes: 215
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How are these Amazon Boxes and Pallets sourced?',
    answer: 'We purchase extreme overstock, customer return lots, and shelf-pulled liquidation crates directly from major logistics facilities in bulk containers. These goods are electronically audited, categorized into tiers, and prepared in our specialized logistics warehouse for cyber shipment.'
  },
  {
    id: 'faq-2',
    question: 'Are the products inside the mystery box working?',
    answer: 'Yes! 99%+ of the electronic items in our curated mystery boxes are brand new overstock or open-box returns that have been tested and approved. Each box contains verified functioning electronic goods with an estimated value exceeding 300% of your purchase cost.'
  },
  {
    id: 'faq-3',
    question: 'How much is shipping, and how long does it take?',
    answer: 'Standard shipping is completely FREE for all boxes, including our heavy LTL freight Cargo Pallets (up to 65 lbs) today! Our order system utilizes automated express delivery routes. Packing takes 12-24 hours, and delivery usually takes between 3 to 5 business days.'
  },
  {
    id: 'faq-4',
    question: 'Can I simulate the unboxing before purchasing?',
    answer: 'Absolutely! Our platform integrates a Neural Scan Simulator on the main dashboard. You can select any tier and trigger a "Real-Time Scan" to preview a sample randomized cargo content list with accurate probability ranges.'
  },
  {
    id: 'faq-5',
    question: 'What is your return policy?',
    answer: 'Due to the deeply discounted nature of bulk liquidation lots and mystery pallet inventories, all sales are final. However, if any high-value certified item is structurally damaged during transport, we will ship an equivalent replacement gadget free of charge.'
  }
];
