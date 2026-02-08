
export enum ServiceCategory {
  DIGITAL = 'Digital Printing',
  SUBLIMATION = 'Sublimation Printing',
  OFFSET = 'Offset Printing',
  LASER = 'Laser Printing'
}

export interface PrintingService {
  id: string;
  category: ServiceCategory;
  items: string[];
  description: string;
  imageUrl: string;
  icon: string;
  color: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}
