export type BikeCategory = "Scooter" | "Maxi Scooter" | "Adventure";

export interface Bike {
  id: string;
  brand: string;
  model: string;
  category: BikeCategory;
  cc: number;
  pricePerDay: number;
  features: string[];
  image: string;
  badge?: string;
}

export interface Extra {
  id: string;
  label: string;
  price: number;
  type: "daily" | "fixed";
  icon: string;
}

export interface BookingState {
  bike: Bike | null;
  startDate: string;
  endDate: string;
  selectedExtras: string[];
}
