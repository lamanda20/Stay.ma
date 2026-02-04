
import { HotelContract } from '../types';
import { hotelRoutes } from '../server/routes/hotelRoutes';

/**
 * HOTEL API CLIENT (Frontend)
 * Communique avec les routes backend TS.
 */
export const hotelApi = {
  async fetchAll(): Promise<HotelContract[]> {
    const response = await hotelRoutes('/api/hotels', 'GET', null);
    if (response.error) throw new Error(response.error);
    return response.data;
  },

  async save(hotel: HotelContract): Promise<HotelContract> {
    const response = await hotelRoutes('/api/hotels', 'POST', hotel);
    if (response.error) throw new Error(response.error);
    return response.data;
  },

  async scanWithAI(image: string, mimeType: string): Promise<any> {
    const response = await hotelRoutes('/api/scan-contract', 'POST', { image, mimeType });
    if (response.error) throw new Error(response.error);
    return response.data;
  }
};
