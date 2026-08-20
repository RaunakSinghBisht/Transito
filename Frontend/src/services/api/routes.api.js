import axiosClient from './axiosClient';

const FALLBACK_ROUTES = [
  {
    _id: 'route-101',
    name: 'Route 12 — Central Terminal ↔ Railway Junction',
    stops: ['stop-1', 'stop-2', 'stop-3'],
    stopDetails: [
      { _id: 'stop-1', name: 'Central Bus Terminal (ISBT)', location: { coordinates: [78.0322, 30.3165] } },
      { _id: 'stop-2', name: 'Clock Tower Square', location: { coordinates: [78.0418, 30.3244] } },
      { _id: 'stop-3', name: 'Railway Junction East', location: { coordinates: [78.0435, 30.3116] } },
    ],
    totalDistance: 6.8,
    avgDuration: 22,
    color: '#06b6d4',
  },
  {
    _id: 'route-102',
    name: 'Route 7A — Central Terminal ↔ University Campus',
    stops: ['stop-1', 'stop-3', 'stop-4', 'stop-5'],
    stopDetails: [
      { _id: 'stop-1', name: 'Central Bus Terminal (ISBT)', location: { coordinates: [78.0322, 30.3165] } },
      { _id: 'stop-3', name: 'Railway Junction East', location: { coordinates: [78.0435, 30.3116] } },
      { _id: 'stop-4', name: 'District Hospital & Medical College', location: { coordinates: [78.0556, 30.3340] } },
      { _id: 'stop-5', name: 'City University Campus', location: { coordinates: [78.0722, 30.3450] } },
    ],
    totalDistance: 12.4,
    avgDuration: 38,
    color: '#10b981',
  },
  {
    _id: 'route-103',
    name: 'Route 24 — Clock Tower ↔ Tech Park Metro',
    stops: ['stop-2', 'stop-3', 'stop-5', 'stop-6'],
    stopDetails: [
      { _id: 'stop-2', name: 'Clock Tower Square', location: { coordinates: [78.0418, 30.3244] } },
      { _id: 'stop-3', name: 'Railway Junction East', location: { coordinates: [78.0435, 30.3116] } },
      { _id: 'stop-5', name: 'City University Campus', location: { coordinates: [78.0722, 30.3450] } },
      { _id: 'stop-6', name: 'Technology Park Sector 5', location: { coordinates: [78.0850, 30.3550] } },
    ],
    totalDistance: 15.2,
    avgDuration: 45,
    color: '#8b5cf6',
  },
];

export const routesAPI = {
  getAllRoutes: async () => {
    try {
      const res = await axiosClient.get('/api/routes');
      return (res.data?.data || res.data)?.length ? (res.data?.data || res.data) : FALLBACK_ROUTES;
    } catch {
      return FALLBACK_ROUTES;
    }
  },

  getRouteById: async (id) => {
    try {
      const res = await axiosClient.get(`/api/routes/${id}`);
      return res.data?.data || res.data || FALLBACK_ROUTES.find((r) => r._id === id);
    } catch {
      return FALLBACK_ROUTES.find((r) => r._id === id) || FALLBACK_ROUTES[0];
    }
  },

  searchRoutes: async (fromStopId, toStopId) => {
    try {
      const res = await axiosClient.get('/api/routes/search', {
        params: { from: fromStopId, to: toStopId },
      });
      return (res.data?.data || res.data)?.length
        ? res.data?.data || res.data
        : FALLBACK_ROUTES.filter((r) => r.stops.includes(fromStopId) && r.stops.includes(toStopId));
    } catch {
      return FALLBACK_ROUTES.filter(
        (r) => r.stops.includes(fromStopId) && r.stops.includes(toStopId)
      );
    }
  },
};

export default routesAPI;
