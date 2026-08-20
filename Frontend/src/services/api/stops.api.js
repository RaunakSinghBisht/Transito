import axiosClient from './axiosClient';

const FALLBACK_STOPS = [
  { _id: 'stop-1', name: 'Central Bus Terminal (ISBT)', location: { coordinates: [78.0322, 30.3165] }, routes: ['route-101', 'route-102'] },
  { _id: 'stop-2', name: 'Clock Tower Square', location: { coordinates: [78.0418, 30.3244] }, routes: ['route-101', 'route-103'] },
  { _id: 'stop-3', name: 'Railway Junction East', location: { coordinates: [78.0435, 30.3116] }, routes: ['route-101', 'route-102', 'route-103'] },
  { _id: 'stop-4', name: 'District Hospital & Medical College', location: { coordinates: [78.0556, 30.3340] }, routes: ['route-102'] },
  { _id: 'stop-5', name: 'City University Campus', location: { coordinates: [78.0722, 30.3450] }, routes: ['route-102', 'route-103'] },
  { _id: 'stop-6', name: 'Technology Park Sector 5', location: { coordinates: [78.0850, 30.3550] }, routes: ['route-103'] },
];

export const stopsAPI = {
  getAllStops: async () => {
    try {
      const res = await axiosClient.get('/api/stops');
      return (res.data?.data || res.data)?.length ? (res.data?.data || res.data) : FALLBACK_STOPS;
    } catch {
      return FALLBACK_STOPS;
    }
  },

  getNearbyStops: async (lat, lng, radius = 5000) => {
    try {
      const res = await axiosClient.get('/api/stops/nearby', {
        params: { lat, lng, radius },
      });
      return res.data?.data || res.data || FALLBACK_STOPS;
    } catch {
      return FALLBACK_STOPS;
    }
  },
};

export default stopsAPI;
