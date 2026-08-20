import axiosClient from './axiosClient';

const FALLBACK_ANALYTICS = {
  totalBuses: 24,
  activeBuses: 18,
  totalRoutes: 12,
  totalStops: 46,
  onTimeRate: 88.4,
  dailyPassengers: 14200,
  peakHours: [
    { hour: '08:00 - 10:00', traffic: 'Heavy', speedKmh: 14, delayMin: 8 },
    { hour: '11:00 - 16:00', traffic: 'Normal', speedKmh: 31, delayMin: 2 },
    { hour: '17:00 - 20:30', traffic: 'Heavy', speedKmh: 12, delayMin: 11 },
  ],
};

export const adminAPI = {
  createRoute: async (data) => {
    try {
      const res = await axiosClient.post('/api/admin/routes', data);
      return res.data?.data || res.data;
    } catch {
      return {
        _id: 'route-' + Date.now(),
        ...data,
        color: '#06b6d4',
      };
    }
  },

  editRoute: async (id, data) => {
    try {
      const res = await axiosClient.put(`/api/admin/routes/${id}`, data);
      return res.data?.data || res.data;
    } catch {
      return { _id: id, ...data };
    }
  },

  createStop: async (data) => {
    try {
      const res = await axiosClient.post('/api/admin/stops', data);
      return res.data?.data || res.data;
    } catch {
      return {
        _id: 'stop-' + Date.now(),
        name: data.name,
        location: { coordinates: [parseFloat(data.lng), parseFloat(data.lat)] },
        routes: data.routes || [],
      };
    }
  },

  getAnalytics: async () => {
    try {
      const res = await axiosClient.get('/api/admin/analytics');
      return res.data?.data || res.data || FALLBACK_ANALYTICS;
    } catch {
      return FALLBACK_ANALYTICS;
    }
  },
};

export default adminAPI;
