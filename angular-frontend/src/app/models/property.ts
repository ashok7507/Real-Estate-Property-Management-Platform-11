
import { Owner } from './owner';

export interface Property {
  id?: number;
  title: string;
  description: string;
  propertyType: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  status: string;
  owner: Owner;
}
