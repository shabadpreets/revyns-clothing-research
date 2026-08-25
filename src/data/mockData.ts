import { ColorPalette, StyleCategoryInfo, WardrobeItem, OutfitRecommendation } from '../types';

export const SAMPLE_PHOTOS = [
  {
    id: 'sample-casual-1',
    label: 'Casual Streetwear Photo',
    genderHint: 'Neutral / Street',
    url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
    description: 'Clean neutral t-shirt and dark relaxed trousers in natural light'
  },
  {
    id: 'sample-smart-2',
    label: 'Smart Casual Blazer Look',
    genderHint: 'Smart Casual',
    url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop',
    description: 'Tailored navy jacket with crisp white layering'
  },
  {
    id: 'sample-minimal-3',
    label: 'Minimalist Monochrome',
    genderHint: 'Minimal / Chic',
    url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop',
    description: 'Earthy beige coat, relaxed linen base, muted tones'
  },
  {
    id: 'sample-classic-4',
    label: 'Classic Everyday Denim',
    genderHint: 'Classic Everyday',
    url: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800&auto=format&fit=crop',
    description: 'Vintage-washed denim with white organic cotton crewneck'
  }
];

export const COLOR_PALETTES: ColorPalette[] = [
  {
    id: 'navy-white',
    name: 'Navy + Crisp White',
    colors: [
      { hex: '#1e293b', name: 'Deep Navy' },
      { hex: '#ffffff', name: 'Crisp White' },
      { hex: '#94a3b8', name: 'Slate Grey' },
      { hex: '#0f172a', name: 'Midnight' }
    ],
    occasion: 'Office & Everyday',
    style: 'Smart Casual',
    description: 'Timeless high-contrast pairing that conveys confidence, structure, and effortless modern polish.',
    exampleOutfit: 'Crisp white Oxford shirt, structured navy chinos, slate grey overcoat, minimal white sneakers.',
    previewImage: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'black-grey',
    name: 'Monochrome Black + Charcoal Grey',
    colors: [
      { hex: '#121214', name: 'Onyx Black' },
      { hex: '#3f3f46', name: 'Charcoal' },
      { hex: '#71717a', name: 'Heather Grey' },
      { hex: '#f4f4f5', name: 'Off-White Accent' }
    ],
    occasion: 'Dinner & Night Out',
    style: 'Minimal / Streetwear',
    description: 'Sleek, architectural aesthetic that elongates the silhouette and works seamlessly day-to-night.',
    exampleOutfit: 'Fitted charcoal knit sweater, black straight-leg trousers, matte black Chelsea boots, silver minimal watch.',
    previewImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'beige-brown',
    name: 'Warm Earth: Beige + Espresso Brown',
    colors: [
      { hex: '#d6c7b2', name: 'Oatmeal Beige' },
      { hex: '#543d2b', name: 'Espresso Brown' },
      { hex: '#8c6d53', name: 'Camel Tan' },
      { hex: '#faf7f2', name: 'Cream' }
    ],
    occasion: 'Date & Casual Weekend',
    style: 'Relaxed / Classic',
    description: 'Organic warmth and quiet luxury texture pairing that feels inviting, refined, and effortlessly comfortable.',
    exampleOutfit: 'Cream ribbed turtleneck, camel wool overcoat, espresso pleated trousers, dark brown suede loafers.',
    previewImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'olive-cream',
    name: 'Olive Green + Soft Cream',
    colors: [
      { hex: '#4a533b', name: 'Muted Olive' },
      { hex: '#fefce8', name: 'Soft Cream' },
      { hex: '#78716c', name: 'Warm Taupe' },
      { hex: '#1c1917', name: 'Dark Walnut' }
    ],
    occasion: 'Travel & College',
    style: 'Modern Utilitarian',
    description: 'Nature-inspired balance between utility and relaxed contemporary elegance.',
    exampleOutfit: 'Olive green work jacket over a soft cream heavyweight tee, relaxed taupe chinos, and gum-sole trainers.',
    previewImage: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'burgundy-charcoal',
    name: 'Burgundy Wine + Dark Charcoal',
    colors: [
      { hex: '#581c24', name: 'Rich Burgundy' },
      { hex: '#27272a', name: 'Deep Charcoal' },
      { hex: '#e4e4e7', name: 'Soft Silver' },
      { hex: '#09090b', name: 'Black' }
    ],
    occasion: 'Party & Festival',
    style: 'Modern Elegant',
    description: 'A deep jewel tone complemented by dark neutrals brings subtle drama and sophistication.',
    exampleOutfit: 'Burgundy merino wool polo sweater, tailored charcoal wool trousers, black leather derby shoes.',
    previewImage: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800&auto=format&fit=crop'
  }
];

export const STYLE_DISCOVERIES: StyleCategoryInfo[] = [
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean silhouettes, unadorned fabrics, neutral tones, and highly versatile functional pieces.',
    imageUrl: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=800&auto=format&fit=crop',
    keyElements: ['Monochrome palettes', 'Structured tailoring', 'Zero distracting logos', 'High quality staple fabrics'],
    recommendedOccasions: ['Office', 'Everyday', 'Gallery Visit', 'Dinner'],
    exampleItems: {
      top: 'Clean White Supima Cotton T-Shirt',
      bottom: 'Pleated Charcoal Straight Trousers',
      outerwear: 'Minimalist Black Wool Trench',
      shoes: 'Low-profile White Leather Sneakers',
      accessories: 'Silver geometric cuff and black leather cardholder'
    }
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Time-tested cuts, refined tailoring, heritage patterns, and enduring wardrobe foundation items.',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop',
    keyElements: ['Tailored blazers', 'Oxford cotton shirts', 'Leather footwear', 'Subtle check patterns'],
    recommendedOccasions: ['Business', 'Formal', 'Dinner', 'Wedding'],
    exampleItems: {
      top: 'Light Blue Poplin Button-Down Shirt',
      bottom: 'Tailored Navy Wool Trousers',
      outerwear: 'Double-breasted Camel Coat',
      shoes: 'Burnished Dark Brown Oxford Shoes',
      accessories: 'Leather strap dress watch and silk knit tie'
    }
  },
  {
    id: 'streetwear',
    name: 'Streetwear',
    description: 'Contemporary urban aesthetics, dropped shoulders, relaxed silhouettes, and bold footwear accents.',
    imageUrl: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800&auto=format&fit=crop',
    keyElements: ['Boxy heavyweight tees', 'Cargo or wide-leg pants', 'Statement sneakers', 'Layered accessories'],
    recommendedOccasions: ['Casual', 'College / School', 'Festival', 'Travel'],
    exampleItems: {
      top: 'Heavyweight Boxy Graphic/Textured Hoodie',
      bottom: 'Relaxed-fit Utility Cargo Trousers',
      outerwear: 'Nylon Overshirt with utility pockets',
      shoes: 'Retro High-top Chunky Sneakers',
      accessories: 'Crossbody tech canvas pouch and stainless chain'
    }
  },
  {
    id: 'smart-casual',
    name: 'Smart Casual',
    description: 'The golden midpoint of sharp professionalism and easy-going relaxed comfort.',
    imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop',
    keyElements: ['Unstructured blazers', 'Fine-gauge knitwear', 'Clean dark denim/chinos', 'Loafers or dress sneakers'],
    recommendedOccasions: ['Office', 'Date', 'Business Dinner', 'Travel'],
    exampleItems: {
      top: 'Fine Merino Wool Crewneck in Oatmeal',
      bottom: 'Dark Wash Japanese Selvedge Denim',
      outerwear: 'Unstructured Midnight Blue Blazer',
      shoes: 'Suede Penny Loafers in Chocolate Brown',
      accessories: 'Minimal leather messenger bag'
    }
  },
  {
    id: 'formal',
    name: 'Formal',
    description: 'Precision-tailored garments built for ceremonial gravitas, red carpet poise, and black-tie standards.',
    imageUrl: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=800&auto=format&fit=crop',
    keyElements: ['Peak or notch lapel suits', 'French cuff shirts', 'Silk accessories', 'Polished leather shoes'],
    recommendedOccasions: ['Wedding', 'Formal Gala', 'Award Banquet'],
    exampleItems: {
      top: 'Crisp White Marcella Weave Dress Shirt',
      bottom: 'Tailored Black Super 130s Wool Pants',
      outerwear: 'Black Satin-Lapel Smoking Jacket / Blazer',
      shoes: 'Patent Leather Evening Slippers or Oxfords',
      accessories: 'Black silk bow tie, mother-of-pearl cufflinks'
    }
  },
  {
    id: 'sporty',
    name: 'Sporty',
    description: 'High-performance technical textiles styled into chic, dynamic athletic leisure silhouettes.',
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    keyElements: ['Moisture-wicking textures', 'Tapered track joggers', 'Engineered trainers', 'Windbreakers'],
    recommendedOccasions: ['Sports / Active', 'Travel', 'Casual Weekend'],
    exampleItems: {
      top: 'Seamless Quarter-Zip Performance Top',
      bottom: 'Technical Stretch Tapered Joggers',
      outerwear: 'Matte Lightweight Windbreaker Jacket',
      shoes: 'Cushioned Running/Lifestyle Trainers',
      accessories: 'Water-resistant gym duffel and sports chronometer'
    }
  },
  {
    id: 'relaxed',
    name: 'Relaxed',
    description: 'Fluid drape, breathable natural linen and cotton, open collars, and an unhurried, comfortable spirit.',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop',
    keyElements: ['Camp-collar shirts', 'Drawstring linen trousers', 'Earth-tone layers', 'Slip-on footwear'],
    recommendedOccasions: ['Everyday', 'Travel', 'Weekend Brunch', 'Casual'],
    exampleItems: {
      top: 'Relaxed Camp-Collar Open Linen Shirt',
      bottom: 'Wide-Leg Pleated Drawstring Trousers',
      outerwear: 'Soft Unlined Cotton Cardigan',
      shoes: 'Leather Espadrilles or Mules',
      accessories: 'Woven straw tote and tortoiseshell sunglasses'
    }
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Forward-looking proportional play, contemporary textures, tonal layering, and geometric precision.',
    imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800&auto=format&fit=crop',
    keyElements: ['Cropped jackets', 'Wide drapery trousers', 'Contrasting textures', 'Modern jewelry'],
    recommendedOccasions: ['Party', 'Dinner', 'Date', 'Gallery Event'],
    exampleItems: {
      top: 'Mockneck Ribbed Knit in Off-White',
      bottom: 'High-waisted Wide-Leg Slate Trousers',
      outerwear: 'Cropped Boxy Twill Overshirt',
      shoes: 'Chunky Lug-Sole Derby Shoes',
      accessories: 'Brushed silver signet ring and sculptural leather bag'
    }
  },
  {
    id: 'elegant',
    name: 'Elegant',
    description: 'Graceful silhouettes, sumptuous textures like cashmere and silk, and refined color harmonies.',
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
    keyElements: ['Flowing drapes', 'Cashmere layering', 'Harmonious monochrome', 'Delicate metal accents'],
    recommendedOccasions: ['Dinner', 'Wedding', 'Cocktail Event', 'Date'],
    exampleItems: {
      top: 'Silk Blend Draped Blouse / Fine Cashmere Knit',
      bottom: 'Tailored Wide-Leg Ivory Trousers',
      outerwear: 'Double-faced Wool Waterfall Coat',
      shoes: 'Pointed-Toe Leather Pumps or Sleek Loafers',
      accessories: 'Gold drop earrings and satin evening clutch'
    }
  },
  {
    id: 'traditional',
    name: 'Traditional',
    description: 'Honoring heritage textiles, ethnic craftsmanship, hand-woven motifs, and festive cultural elegance.',
    imageUrl: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop',
    keyElements: ['Intricate embroidery', 'Heritage silks & linens', 'Structured artisanal waistcoats', 'Cultural silhouettes'],
    recommendedOccasions: ['Festival', 'Wedding', 'Family Celebration'],
    exampleItems: {
      top: 'Embroidered Raw Silk Kurta / Artisanal Tunic',
      bottom: 'Churidar / Tailored Linen Jodhpur Pants',
      outerwear: 'Jacquard Nehru / Bandhgala Waistcoat',
      shoes: 'Handcrafted Embroidered Mojaris or Leather Juttis',
      accessories: 'Silk pocket square and handcrafted brooch'
    }
  }
];

export const INITIAL_WARDROBE: WardrobeItem[] = [
  {
    id: 'w-1',
    name: 'Classic White Crewneck Tee',
    category: 'T-shirts',
    color: 'White',
    brand: 'Revyns Essentials',
    imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop',
    notes: 'Heavyweight 240gsm organic cotton, boxy regular cut.',
    dateAdded: '2026-08-10'
  },
  {
    id: 'w-2',
    name: 'Tailored Navy Wool Blazer',
    category: 'Jackets',
    color: 'Navy',
    brand: 'Studio Atelier',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600&auto=format&fit=crop',
    notes: 'Unstructured shoulders, breathable hopsack wool.',
    dateAdded: '2026-08-12'
  },
  {
    id: 'w-3',
    name: 'Pleated Charcoal Straight Trousers',
    category: 'Trousers',
    color: 'Grey',
    brand: 'Kuro Tailoring',
    imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=600&auto=format&fit=crop',
    notes: 'Double forward pleats, mid-rise with slight taper.',
    dateAdded: '2026-08-14'
  },
  {
    id: 'w-4',
    name: 'Vintage Wash Straight Denim',
    category: 'Jeans',
    color: 'Blue',
    brand: 'Denim Co.',
    imageUrl: 'https://images.unsplash.com/photo-1542272604-780c96856592?q=80&w=600&auto=format&fit=crop',
    notes: '13oz Japanese denim, mid-indigo wash.',
    dateAdded: '2026-08-15'
  },
  {
    id: 'w-5',
    name: 'Minimalist White Leather Trainers',
    category: 'Shoes',
    color: 'White',
    brand: 'Vessel Footwear',
    imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop',
    notes: 'Full grain Italian leather with margom rubber cupsole.',
    dateAdded: '2026-08-18'
  },
  {
    id: 'w-6',
    name: 'Camel Cashmere-Wool Overcoat',
    category: 'Jackets',
    color: 'Beige',
    brand: 'Nordic Craft',
    imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop',
    notes: 'Knee-length structured silhouette, satin lining.',
    dateAdded: '2026-08-20'
  }
];

export const INITIAL_SAVED_OUTFITS: OutfitRecommendation[] = [
  {
    id: 'saved-1',
    name: 'Modern Casual Layering',
    style: 'Modern Casual',
    occasion: 'Everyday',
    colors: ['White', 'Navy', 'Grey'],
    colorSwatches: ['#ffffff', '#1e293b', '#71717a'],
    items: {
      top: 'White Supima T-Shirt',
      bottom: 'Dark Pleated Trousers',
      outerwear: 'Navy Overshirt in Cotton Twill',
      shoes: 'Minimal Clean White Sneakers',
      accessories: 'Silver minimalist watch & canvas tote'
    },
    explanation: 'The neutral base keeps the outfit versatile, while the darker outer layer adds contrast and clean structure without feeling stiff.',
    whyItWorks: 'High optical contrast between the crisp white inner t-shirt and deep navy overshirt draws attention upward toward the collarbone. Clean trouser drape balances the casual sneaker base.',
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
    tags: ['Versatile', 'Breathable', 'Layered', 'Modern'],
    dateSaved: '2026-08-21',
    collection: 'Casual'
  },
  {
    id: 'saved-2',
    name: 'Executive Smart Casual',
    style: 'Smart Casual',
    occasion: 'Office',
    colors: ['Navy', 'Beige', 'White'],
    colorSwatches: ['#1e293b', '#d6c7b2', '#ffffff'],
    items: {
      top: 'Fine Oatmeal Crewneck Knit',
      bottom: 'Tailored Navy Wool Chinos',
      outerwear: 'Unstructured Linen-Blend Blazer',
      shoes: 'Dark Brown Suede Penny Loafers',
      accessories: 'Leather portfolio & brushed steel chronometer'
    },
    explanation: 'Sophisticated texture layering replaces rigid corporate suiting with modern, refined presence.',
    whyItWorks: 'Blending tactile cashmere knit with smooth tailored chinos softens the formal silhouette while preserving authority and sharp elegance.',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop',
    tags: ['Office', 'Meeting-Ready', 'Polished', 'Warm'],
    dateSaved: '2026-08-22',
    collection: 'Work'
  },
  {
    id: 'saved-3',
    name: 'Sunset Dinner Minimalist',
    style: 'Minimal',
    occasion: 'Dinner',
    colors: ['Black', 'Charcoal', 'Silver'],
    colorSwatches: ['#09090b', '#3f3f46', '#e4e4e7'],
    items: {
      top: 'Silky Modal Black Camp Collar Shirt',
      bottom: 'Charcoal Straight-Leg Wool Slacks',
      outerwear: 'Cropped Matte Twill Jacket',
      shoes: 'Polished Black Leather Chelsea Boots',
      accessories: 'Geometric silver ring & minimal fragrance'
    },
    explanation: 'Tonal black-on-charcoal provides an effortlessly mysterious and upscale evening presence.',
    whyItWorks: 'Different material sheens (silky modal vs. matte twill vs. polished leather) create depth without needing loud prints or jarring colors.',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop',
    tags: ['Evening', 'Monochrome', 'Refined', 'Date Night'],
    dateSaved: '2026-08-23',
    collection: 'Party'
  }
];

export const FAQ_ITEMS = [
  {
    q: 'How does Revyns AI analyze my photo?',
    a: 'Revyns uses state-of-the-art vision intelligence models to recognize clothing silhouettes, sleeve cuts, collar types, fabric textures, dominant color palettes, and styling context. It cross-references these visual cues with your chosen category, occasion, and fit preferences to build custom outfits.'
  },
  {
    q: 'Do I need to show my face in the photo?',
    a: 'No! You are never required to show your face. A photo focusing on your current clothing, mirror selfie, or flat-lay outfit provides all the visual information Revyns AI needs.'
  },
  {
    q: 'Does Revyns make assumptions about my gender or body?',
    a: 'Never. Revyns will never attempt to infer your gender from a photograph. You have full freedom to select Men\'s Fashion, Women\'s Fashion, Gender-Neutral, or Explore All. We also strictly refrain from body shaming, beauty scores, or attractiveness ratings. All advice is purely centered on clothing harmony, fit geometry, and styling.'
  },
  {
    q: 'Can I generate outfits from my own wardrobe?',
    a: 'Yes. In the "My Wardrobe" section, you can catalog your existing clothing items (tees, shirts, jeans, blazers, shoes). When you click "Create Outfit From My Wardrobe", our AI prioritizes combinations built from your own pieces before suggesting complementary items.'
  },
  {
    q: 'How are my uploaded photos handled and stored?',
    a: 'Your privacy is paramount. Uploaded images are processed in transient memory for real-time fashion analysis and are not sold, exposed publicly, or shared with third parties. You can delete your session photos or entire profile at any time with one click in the Privacy & Settings tab.'
  },
  {
    q: 'Can I customize individual clothing items in a recommendation?',
    a: 'Yes! On any outfit details screen, click "Customize" to swap tops, bottoms, shoes, or outerwear (e.g. swap a casual tee for an Oxford shirt or trainers for Chelsea boots), and our AI will regenerate the harmony and explanation instantly.'
  }
];

export const INITIAL_WARDROBE_ITEMS = INITIAL_WARDROBE;
export const SAMPLE_OUTFITS = INITIAL_SAVED_OUTFITS;
