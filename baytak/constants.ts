import { Category, Product } from './types';

export const WHATSAPP_NUMBER = "15551234567"; // Replace with real number

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Premium Stainless Steel Pot Set',
    description: '5-piece durable stainless steel pot set with glass lids.',
    fullDescription: 'Upgrade your kitchen with this professional-grade stainless steel pot set. Featuring a 3-layer encapsulated base for even heat distribution, ergonomic cool-touch handles, and tempered glass lids to monitor your cooking.',
    price: 129.99,
    category: Category.SETS,
    rating: 4.8,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1584990347449-a0846b1e2925?auto=format&fit=crop&w=800&q=80',
    images: [
        'https://images.unsplash.com/photo-1584990347449-a0846b1e2925?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1623592398244-84c489eb2cb6?auto=format&fit=crop&w=800&q=80'
    ],
    isBestSeller: true,
    specifications: {
      Material: '18/10 Stainless Steel',
      Pieces: '5',
      DishwasherSafe: 'Yes',
      InductionCompatible: 'Yes'
    }
  },
  {
    id: '2',
    name: 'Non-Stick Ceramic Frying Pan',
    description: '10-inch eco-friendly non-stick frying pan.',
    fullDescription: 'Cook healthier meals with less oil using our advanced ceramic non-stick coating. Free from PTFE and PFOA, this pan ensures easy food release and quick cleanup. Perfect for eggs, pancakes, and sautéing vegetables.',
    price: 45.00,
    category: Category.PANS,
    rating: 4.5,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1590486803833-1c5dc8ce84ac?auto=format&fit=crop&w=800&q=80',
    images: [
        'https://images.unsplash.com/photo-1590486803833-1c5dc8ce84ac?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1595257841889-addf7d792048?auto=format&fit=crop&w=800&q=80'
    ],
    isNew: true,
    specifications: {
      Diameter: '10 inches',
      Coating: 'Ceramic Non-Stick',
      Handle: 'Bakelite',
      OvenSafe: 'Up to 350°F'
    }
  },
  {
    id: '3',
    name: 'Pro-Chef Knife Set with Block',
    description: '7-piece high-carbon steel knife set with wooden block.',
    fullDescription: 'Precision cutting starts here. This set includes a Chef\'s knife, bread knife, utility knife, paring knife, and shears, all housed in a beautiful acacia wood block. Razor-sharp edges that retain their sharpness longer.',
    price: 89.95,
    category: Category.CUTLERY,
    rating: 4.9,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1593618998160-e34015e67543?auto=format&fit=crop&w=800&q=80',
    images: [
        'https://images.unsplash.com/photo-1593618998160-e34015e67543?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=800&q=80'
    ],
    isBestSeller: true,
    specifications: {
      Material: 'High-Carbon Stainless Steel',
      Pieces: '7',
      BlockMaterial: 'Acacia Wood',
      SharpeningSteel: 'Included'
    }
  },
  {
    id: '4',
    name: 'Azure Blue Dinnerware Set',
    description: '16-piece stoneware dinner set service for 4.',
    fullDescription: 'Bring elegance to your table with this stunning blue stoneware set. Includes dinner plates, salad plates, bowls, and mugs. The reactive glaze finish makes every piece unique. Microwave and dishwasher safe.',
    price: 65.00,
    category: Category.ACCESSORIES,
    rating: 4.6,
    reviews: 56,
    image: 'https://images.unsplash.com/photo-1603194059083-d9d06b6f790c?auto=format&fit=crop&w=800&q=80',
    images: [
        'https://images.unsplash.com/photo-1603194059083-d9d06b6f790c?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      Material: 'Stoneware',
      ServiceFor: '4',
      Finish: 'Reactive Glaze',
      MicrowaveSafe: 'Yes'
    }
  },
  {
    id: '5',
    name: 'Cast Iron Skillet (12-inch)',
    description: 'Pre-seasoned heavy duty cast iron skillet.',
    fullDescription: 'The workhorse of the kitchen. Superior heat retention and searing capability. Pre-seasoned with vegetable oil so it\'s ready to use right out of the box. Ideal for stovetop, oven, grill, or campfire.',
    price: 35.99,
    category: Category.PANS,
    rating: 4.9,
    reviews: 430,
    image: 'https://images.unsplash.com/photo-1585252579679-e16e033d42c3?auto=format&fit=crop&w=800&q=80',
    images: [
        'https://images.unsplash.com/photo-1585252579679-e16e033d42c3?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1604543501719-f559bc438992?auto=format&fit=crop&w=800&q=80'
    ],
    isBestSeller: true,
    specifications: {
      Material: 'Cast Iron',
      Diameter: '12 inches',
      PreSeasoned: 'Yes',
      Weight: '6.5 lbs'
    }
  },
  {
    id: '6',
    name: 'Silicone Cooking Utensil Set',
    description: '12-piece heat resistant silicone tools with bamboo handles.',
    fullDescription: 'Protect your non-stick cookware with these soft yet durable silicone utensils. The set covers all your cooking needs from flipping to stirring. The natural bamboo handles provide a comfortable grip and a touch of warmth.',
    price: 29.50,
    category: Category.ACCESSORIES,
    rating: 4.4,
    reviews: 78,
    image: 'https://images.unsplash.com/photo-1533026849480-c8f33190899f?auto=format&fit=crop&w=800&q=80',
    images: [
        'https://images.unsplash.com/photo-1533026849480-c8f33190899f?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1598511726623-d20f92d47545?auto=format&fit=crop&w=800&q=80'
    ],
    isNew: true,
    specifications: {
      HeadMaterial: 'Food-grade Silicone',
      HandleMaterial: 'Bamboo',
      HeatResistance: 'Up to 446°F',
      BPAFree: 'Yes'
    }
  },
  {
    id: '7',
    name: 'Dutch Oven (6 Quart)',
    description: 'Enameled cast iron dutch oven in classic blue.',
    fullDescription: 'Perfect for slow cooking, braising, and baking bread. The heavy lid locks in moisture and flavor. The light-colored enamel interior makes it easy to monitor cooking progress.',
    price: 79.99,
    category: Category.POTS,
    rating: 4.8,
    reviews: 150,
    image: 'https://images.unsplash.com/photo-1616259021884-3c66f6874837?auto=format&fit=crop&w=800&q=80',
    images: [
        'https://images.unsplash.com/photo-1616259021884-3c66f6874837?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1585834894321-2f7e0344c45e?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      Material: 'Enameled Cast Iron',
      Capacity: '6 Quarts',
      OvenSafe: 'Up to 500°F',
      Color: 'Baytak Blue'
    }
  },
  {
    id: '9',
    name: 'Bamboo Cutting Board Set',
    description: 'Set of 3 organic bamboo cutting boards.',
    fullDescription: 'Sustainable and knife-friendly. Three sizes for different tasks. Features juice grooves to keep your counters clean and non-slip edges for safety.',
    price: 24.99,
    category: Category.ACCESSORIES,
    rating: 4.5,
    reviews: 112,
    image: 'https://images.unsplash.com/photo-1617462111582-7b0682247b4d?auto=format&fit=crop&w=800&q=80',
    images: [
        'https://images.unsplash.com/photo-1617462111582-7b0682247b4d?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1594385208974-2e75f8d7bb48?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      Material: 'Organic Bamboo',
      Count: '3 Boards',
      DishwasherSafe: 'No (Hand wash)',
      Feature: 'Juice Groove'
    }
  }
];