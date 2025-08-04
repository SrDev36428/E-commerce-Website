import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Bosch Professional GSB 120-LI Cordless Combi Drill',
    price: 89.99,
    originalPrice: 109.99,
    image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Power Tools',
    rating: 4.7,
    reviewCount: 245,
    description: 'Professional cordless combi drill with 12V Li-ion battery. Perfect for drilling and screwdriving in wood, metal, and masonry.',
    features: ['12V Li-ion battery', '2-speed gearbox', 'LED work light', 'Keyless chuck'],
    inStock: true,
    brand: 'Bosch'
  },
  {
    id: '2',
    name: 'Stanley FatMax Tape Measure 8m',
    price: 24.99,
    image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Hand Tools',
    rating: 4.8,
    reviewCount: 189,
    description: 'Heavy-duty tape measure with BladeArmor coating for extended blade life. Features mylar polyester film for durability.',
    features: ['8m length', 'BladeArmor coating', 'Tru-Zero hook', 'Impact resistant case'],
    inStock: true,
    brand: 'Stanley'
  },
  {
    id: '3',
    name: 'DeWalt DWS774 Mitre Saw 216mm',
    price: 299.99,
    originalPrice: 349.99,
    image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Power Tools',
    rating: 4.9,
    reviewCount: 156,
    description: 'Compact sliding compound mitre saw with XPS cross cut positioning system for accurate cutting alignment.',
    features: ['216mm blade', 'XPS positioning system', 'Compact design', 'Dust collection'],
    inStock: true,
    brand: 'DeWalt'
  },
  {
    id: '4',
    name: 'Screwfix Essential Socket Set 42 Piece',
    price: 19.99,
    image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Hand Tools',
    rating: 4.5,
    reviewCount: 312,
    description: 'Comprehensive socket set with chrome vanadium steel construction. Includes ratchet handle and extension bars.',
    features: ['42 pieces', 'Chrome vanadium steel', 'Quick release ratchet', 'Storage case included'],
    inStock: true,
    brand: 'Screwfix'
  },
  {
    id: '5',
    name: 'Wickes Multi-Purpose Ladder 4.75m',
    price: 159.99,
    image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Ladders',
    rating: 4.6,
    reviewCount: 89,
    description: 'Versatile aluminum ladder that converts to stepladder, extension ladder, or scaffolding platform.',
    features: ['4.75m max height', 'Aluminum construction', 'Multi-position', 'Safety locks'],
    inStock: false,
    brand: 'Wickes'
  },
  {
    id: '6',
    name: 'Makita DHP453Z Cordless Combi Drill 18V',
    price: 79.99,
    image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Power Tools',
    rating: 4.8,
    reviewCount: 278,
    description: 'Compact and lightweight 18V cordless combi drill with 2-speed transmission and 16 torque settings.',
    features: ['18V compatibility', '2-speed transmission', '16 torque settings', 'Compact design'],
    inStock: true,
    brand: 'Makita'
  }
];

export const categories = [
  'All Categories',
  'Power Tools',
  'Hand Tools',
  'Ladders',
  'Safety Equipment',
  'Fixings',
  'Electrical'
];

export const brands = [
  'All Brands',
  'Bosch',
  'DeWalt',
  'Makita',
  'Stanley',
  'Screwfix',
  'Wickes'
];