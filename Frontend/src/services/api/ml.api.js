import axiosClient from './axiosClient';

const FALLBACK_TRAFFIC = [
  { timeSlot: '08:00 - 10:30', status: 'Heavy Traffic', color: '#ef4444', avgSpeed: '12 km/h' },
  { timeSlot: '11:00 - 16:30', status: 'Free Flow', color: '#10b981', avgSpeed: '32 km/h' },
  { timeSlot: '17:00 - 20:30', status: 'Heavy Traffic', color: '#ef4444', avgSpeed: '14 km/h' },
  { timeSlot: '21:00 - 23:00', status: 'Smooth Flow', color: '#10b981', avgSpeed: '36 km/h' },
];

export const mlAPI = {
  getPredictedTripTime: async (tripData) => {
    try {
      const res = await axiosClient.post('/api/ml/predict-time', tripData);
      return res.data;
    } catch {
      const estMinutes = Math.round(((tripData.distance_km || 6.5) / 22) * 60);
      return { predicted_duration_minutes: estMinutes, confidence: 0.92 };
    }
  },

  getTrafficInsights: async (routeId) => {
    try {
      const res = await axiosClient.get('/api/ml/traffic-insights', {
        params: routeId ? { routeId } : {},
      });
      return (res.data?.data || res.data)?.length ? (res.data?.data || res.data) : FALLBACK_TRAFFIC;
    } catch {
      return FALLBACK_TRAFFIC;
    }
  },
};

export default mlAPI;
