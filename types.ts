
export interface RoomDescription {
  type: string;
  description: string;
  occupancy: {
    min: number;
    max: number;
    adults: { min: number; max: number };
    children: { min: number; max: number };
  };
  rates: RatePeriod[];
}

export interface RatePeriod {
  from: string;
  to: string;
  basicRate: number;
  sglSupp: number;
  thirdAdultReduct: number;
  releasePeriod: number;
}

export interface HotelContract {
  id: string;
  hotelName: string;
  address: string;
  phone: string;
  category: number; // Stars
  market: string;
  currency: string;
  mealPlan: string;
  rooms: RoomDescription[];
  status: 'Draft' | 'Active' | 'Expired';
  image?: string;
}

export type ViewMode = 'CUSTOMER' | 'ADMIN';
