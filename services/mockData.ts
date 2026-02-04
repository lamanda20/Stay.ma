
import { HotelContract } from '../types';

export const initialHotels: HotelContract[] = [
  {
    id: '1',
    hotelName: 'Pickalbatros Palais des Roses',
    address: 'Agadir, Morocco, 23 km de l\'aéroport AGA, Secteur Balnéaire',
    phone: '+212 (0) 52 838 4949',
    category: 5,
    market: 'All Markets',
    currency: 'MAD',
    mealPlan: 'All-inclusive',
    status: 'Active',
    image: 'https://picsum.photos/seed/palais/800/600',
    rooms: [
      {
        type: 'Standard Room',
        description: 'Shower/Bath, Balcony or Terrace, Air Condition, Sat TV, Safe...',
        occupancy: { min: 1, max: 3, adults: { min: 1, max: 3 }, children: { min: 0, max: 2 } },
        rates: [
          { from: '2026-05-01', to: '2026-05-25', basicRate: 1320, sglSupp: 75, thirdAdultReduct: 15, releasePeriod: 7 }
        ]
      }
    ]
  },
  {
    id: '2',
    hotelName: 'Hyatt Regency Taghazout',
    address: 'KM 17 Route d\'Essaouira, Taghazout, 80007 Morocco',
    phone: '+212 (0) 52 838 0000',
    category: 5,
    market: 'International',
    currency: 'USD',
    mealPlan: 'Bed & Breakfast',
    status: 'Active',
    image: 'https://picsum.photos/seed/hyatt/800/600',
    rooms: [
      {
        type: 'Sea View Suite',
        description: 'Premium suite with panoramic ocean views and private lounge access.',
        occupancy: { min: 1, max: 2, adults: { min: 1, max: 2 }, children: { min: 0, max: 0 } },
        rates: [
          { from: '2026-06-01', to: '2026-08-31', basicRate: 450, sglSupp: 0, thirdAdultReduct: 0, releasePeriod: 14 }
        ]
      }
    ]
  }
];
