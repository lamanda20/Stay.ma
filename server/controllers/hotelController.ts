
import { hotelStore } from '../db/hotelStore';
import { geminiService } from '../services/geminiService';
import { HotelContract } from '../../types';

/**
 * HOTEL CONTROLLER (Backend)
 * Chef d'orchestre traitant les requêtes entrantes.
 */
export const hotelController = {
  async listHotels() {
    try {
      const hotels = hotelStore.getAll();
      return { status: 200, data: hotels };
    } catch (error) {
      return { status: 500, error: "Erreur serveur lors de la récupération." };
    }
  },

  async registerHotel(data: HotelContract) {
    try {
      if (!data.hotelName) {
        return { status: 400, error: "Le nom de l'hôtel est obligatoire." };
      }
      const created = hotelStore.add(data);
      return { status: 201, data: created };
    } catch (error) {
      return { status: 400, error: "Données de contrat invalides." };
    }
  },

  async processContractScan(payload: { image: string, mimeType: string }) {
    try {
      if (!payload.image) {
        return { status: 400, error: "Image manquante pour le scan." };
      }
      const analysis = await geminiService.analyzeContract(payload.image, payload.mimeType);
      return { status: 200, data: analysis };
    } catch (error) {
      console.error("AI Scan Error:", error);
      return { status: 500, error: "L'IA n'a pas pu traiter le document." };
    }
  }
};
