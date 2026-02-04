
import { initialHotels } from '../../services/mockData';
import { HotelContract } from '../../types';

/**
 * HOTEL STORE (Backend DB Layer)
 * Gère le stockage persistant dans le localStorage pour simuler une DB.
 */
class HotelStore {
  private storageKey = 'stay_platform_db_v1';
  private data: HotelContract[];

  constructor() {
    const stored = localStorage.getItem(this.storageKey);
    // On charge les données initiales si la DB est vide
    this.data = stored ? JSON.parse(stored) : initialHotels;
    if (!stored) this.persist();
  }

  private persist() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.data));
  }

  getAll(): HotelContract[] {
    return [...this.data];
  }

  add(hotel: HotelContract): HotelContract {
    const newEntry = { 
      ...hotel, 
      id: Math.random().toString(36).substr(2, 9),
      status: hotel.status || 'Active'
    };
    this.data.unshift(newEntry);
    this.persist();
    return newEntry;
  }

  findById(id: string): HotelContract | undefined {
    return this.data.find(h => h.id === id);
  }
}

export const hotelStore = new HotelStore();
