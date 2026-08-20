import axiosClient from './axiosClient';

const FALLBACK_BUSES = [
  {
    _id: 'bus-1',
    busNumber: 'UK-07-PA-4081',
    routeId: 'route-101',
    routeName: 'Route 12 — Central Terminal ↔ Railway Junction',
    driverName: 'Ramesh Singh',
    status: 'active',
    occupancy: 'Moderate (65%)',
    speed: 28,
    currentLocation: { coordinates: [78.0375, 30.3205] }, // [lng, lat]
    lastSeen: new Date().toISOString(),
    nextStop: 'Clock Tower Square',
    etaMinutes: 4,
  },
  {
    _id: 'bus-2',
    busNumber: 'UK-07-TB-8920',
    routeId: 'route-102',
    routeName: 'Route 7A — Central Terminal ↔ University Campus',
    driverName: 'Mohit Rawat',
    status: 'active',
    occupancy: 'Low (30%)',
    speed: 34,
    currentLocation: { coordinates: [78.0500, 30.3280] },
    lastSeen: new Date().toISOString(),
    nextStop: 'District Hospital',
    etaMinutes: 7,
  },
  {
    _id: 'bus-3',
    busNumber: 'UK-07-QC-1152',
    routeId: 'route-103',
    routeName: 'Route 24 — Clock Tower ↔ Tech Park Metro',
    driverName: 'Vikram Joshi',
    status: 'active',
    occupancy: 'High (85%)',
    speed: 18,
    currentLocation: { coordinates: [78.0650, 30.3400] },
    lastSeen: new Date().toISOString(),
    nextStop: 'City University Campus',
    etaMinutes: 9,
  },
];

export const busesAPI = {
  getLiveBuses: async (routeId = '') => {
    try {
      const res = await axiosClient.get('/api/buses/live', {
        params: routeId ? { routeId } : {},
      });
      return (res.data?.data || res.data)?.length
        ? res.data?.data || res.data
        : routeId
        ? FALLBACK_BUSES.filter((b) => b.routeId === routeId)
        : FALLBACK_BUSES;
    } catch {
      if (routeId) {
        return FALLBACK_BUSES.filter((b) => b.routeId === routeId);
      }
      return FALLBACK_BUSES;
    }
  },

  getBusETA: async (busId, stopId) => {
    try {
      const res = await axiosClient.get(`/api/buses/${busId}/eta`, {
        params: { stopId },
      });
      return res.data || { etaMinutes: 4, distanceKm: 2.3 };
    } catch {
      return { etaMinutes: 4, distanceKm: 2.3 };
    }
  },
};

export default busesAPI;
