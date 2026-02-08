
import { PrintingService, ServiceCategory } from './types';

export const PRINTING_SERVICES: PrintingService[] = [
  {
    id: 'digital',
    category: ServiceCategory.DIGITAL,
    items: ['Custom Stickers', 'Vinyl Banners', 'Wall Decals', 'Window Graphics'],
    description: 'High-speed, high-quality printing perfect for short runs and large format displays. Vibrant colors and crisp details for all your branding needs.',
    imageUrl: 'https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?auto=format&fit=crop&q=80&w=800',
    icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    color: 'blue'
  },
  {
    id: 'sublimation',
    category: ServiceCategory.SUBLIMATION,
    items: ['Custom T-Shirts', 'Ceramic Mugs', 'Glass Frames', 'Personalized Caps'],
    description: 'Durable, vibrant, and permanent prints transferred via heat. Ideal for personalized gifts and corporate merchandise that never fades.',
    imageUrl: 'https://images.unsplash.com/photo-1576016773942-3344d557072d?auto=format&fit=crop&q=80&w=800',
    icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
    color: 'purple'
  },
  {
    id: 'offset',
    category: ServiceCategory.OFFSET,
    items: ['Wall Calendars', 'Promotional Leaflets', 'Event Invitations', 'Product Catalogs'],
    description: 'The industry standard for large volume print jobs. Offers the highest quality finish and cost-effectiveness for mass distribution.',
    imageUrl: 'https://images.unsplash.com/photo-1504198266304-48365ff6d141?auto=format&fit=crop&q=80&w=800',
    icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
    color: 'emerald'
  },
  {
    id: 'laser',
    category: ServiceCategory.LASER,
    items: ['Business Cards', 'Visiting Cards', 'Official Certificates', 'Letterheads'],
    description: 'Precision printing for professional documents. Fast turnaround with high-resolution text and graphics for your business essentials.',
    imageUrl: 'https://images.unsplash.com/photo-1589118949245-7d38baf380d6?auto=format&fit=crop&q=80&w=800',
    icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z',
    color: 'rose'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Marketing Director",
    content: "DigitalGlobe transformed our marketing materials. The banners were stunning and the colors were exactly as per our brand guidelines.",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Local Business Owner",
    content: "I needed 500 business cards in a rush. The laser printing was flawless and delivered ahead of schedule. Highly recommended!",
    avatar: "https://i.pravatar.cc/150?u=michael"
  }
];
