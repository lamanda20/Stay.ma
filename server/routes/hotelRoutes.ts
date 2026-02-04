
import { hotelController } from '../controllers/hotelController';

/**
 * API ROUTES (Backend)
 * Définit les points d'entrée de l'application.
 */
export const hotelRoutes = async (url: string, method: string, body: any) => {
  // Mapping des URLs vers les méthodes du contrôleur
  switch (`${method} ${url}`) {
    case 'GET /api/hotels':
      return await hotelController.listHotels();
      
    case 'POST /api/hotels':
      return await hotelController.registerHotel(body);
      
    case 'POST /api/scan-contract':
      return await hotelController.processContractScan(body);
      
    default:
      return { status: 404, error: `Route ${method} ${url} non trouvée.` };
  }
};
