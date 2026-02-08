
import { ServiceCategory, ServiceItem } from './types';

export const PRINT_SERVICES: ServiceItem[] = [
  // Digital Printing
  {
    id: 'd1',
    name: 'Custom Stickers',
    category: ServiceCategory.DIGITAL,
    description: 'High-quality vinyl stickers with precision die-cut. Weatherproof and UV resistant.',
    imageUrl: 'https://picsum.photos/seed/sticker/800/600',
    priceStart: '$0.50'
  },
  {
    id: 'd2',
    name: 'Large Format Banners',
    category: ServiceCategory.DIGITAL,
    description: 'Durable vinyl banners for events and outdoor advertising. Vibrant colors that last.',
    imageUrl: 'https://picsum.photos/seed/banner/800/600',
    priceStart: '$25.00'
  },
  // Sublimation
  {
    id: 's1',
    name: 'Custom T-Shirts',
    category: ServiceCategory.SUBLIMATION,
    description: 'Full-color fabric printing that won\'t crack or peel. Perfect for sports and promotional gear.',
    imageUrl: 'https://picsum.photos/seed/tshirt/800/600',
    priceStart: '$12.00'
  },
  {
    id: 's2',
    name: 'Premium Ceramic Mugs',
    category: ServiceCategory.SUBLIMATION,
    description: 'Dishwasher safe custom mugs with edge-to-edge printing capabilities.',
    imageUrl: 'https://picsum.photos/seed/mug/800/600',
    priceStart: '$8.00'
  },
  {
    id: 's3',
    name: 'Glass Frames',
    category: ServiceCategory.SUBLIMATION,
    description: 'Elegantly printed photos on crystal clear glass frames for a modern aesthetic.',
    imageUrl: 'https://picsum.photos/seed/glassframe/800/600',
    priceStart: '$35.00'
  },
  // Offset
  {
    id: 'o1',
    name: 'Wall Calendars',
    category: ServiceCategory.OFFSET,
    description: 'Professional bulk calendar printing with various binding options.',
    imageUrl: 'https://picsum.photos/seed/calendar/800/600',
    priceStart: '$4.00'
  },
  {
    id: 'o2',
    name: 'Marketing Leaflets',
    category: ServiceCategory.OFFSET,
    description: 'High-volume flyer and leaflet printing with premium paper stocks.',
    imageUrl: 'https://picsum.photos/seed/leaflet/800/600',
    priceStart: '$0.15'
  },
  {
    id: 'o3',
    name: 'Invitation Cards',
    category: ServiceCategory.OFFSET,
    description: 'Luxurious wedding and event invitations with foil stamping and texture options.',
    imageUrl: 'https://picsum.photos/seed/invitation/800/600',
    priceStart: '$1.50'
  },
  // Laser
  {
    id: 'l1',
    name: 'Business Cards',
    category: ServiceCategory.LASER,
    description: 'Sharp, professional business cards with ultra-fast turnaround times.',
    imageUrl: 'https://picsum.photos/seed/businesscard/800/600',
    priceStart: '$0.25'
  },
  // Certificate
  {
    id: 'c1',
    name: 'Academic Certificates',
    category: ServiceCategory.CERTIFICATE,
    description: 'Official certificates with security features, holographic seals, and heavy-duty parchment.',
    imageUrl: 'https://picsum.photos/seed/certificate/800/600',
    priceStart: '$5.00'
  }
];
