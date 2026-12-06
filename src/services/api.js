import { destinations } from '../data/destinations';
import { guides } from '../data/guides';
import { hospitals } from '../data/hospitals';
import { doctors } from '../data/doctors';
import { pharmacies } from '../data/pharmacies';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

/**
 * Unified data access service.
 * Uses FastAPI backend if VITE_API_URL is configured and reachable;
 * otherwise falls back transparently to structured West Bengal demonstration datasets.
 */
async function fetchWithFallback(endpoint, fallbackData) {
  if (!API_BASE_URL) {
    return { data: fallbackData, source: 'demo-local' };
  }
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    if (!response.ok) throw new Error('API response not ok');
    const json = await response.json();
    return { data: json, source: 'fastapi-backend' };
  } catch {
    return { data: fallbackData, source: 'demo-local' };
  }
}

export const travelMateApi = {
  getDestinations: () => fetchWithFallback('/api/destinations', destinations),
  getGuides: () => fetchWithFallback('/api/guides', guides),
  getHospitals: () => fetchWithFallback('/api/healthcare/hospitals', hospitals),
  getDoctors: () => fetchWithFallback('/api/healthcare/doctors', doctors),
  getPharmacies: () => fetchWithFallback('/api/healthcare/pharmacies', pharmacies),
};
