import { create } from 'zustand';
import { busesAPI, routesAPI, stopsAPI } from '../services/api';
import socketService from '../services/socket';

export const useBusStore = create((set, get) => ({
  liveBuses: {},
  routes: [],
  stops: [],
  selectedRoute: null,
  activeFilterRouteId: 'all',
  userLocation: null,
  isLoadingData: false,
  isTrackingActive: false,

  // Initialize data and connect socket listeners
  initStore: async () => {
    set({ isLoadingData: true });
    try {
      const [routesData, stopsData, busesData] = await Promise.all([
        routesAPI.getAllRoutes(),
        stopsAPI.getAllStops(),
        busesAPI.getLiveBuses(),
      ]);

      const busMap = {};
      busesData.forEach((b) => {
        busMap[b._id] = b;
      });

      set({
        routes: routesData,
        stops: stopsData,
        liveBuses: busMap,
        isLoadingData: false,
      });

      // Subscribe to real-time bus location updates
      socketService.onBusUpdate((update) => {
        get().updateBusPosition(update);
      });
    } catch (err) {
      console.error('Failed to init bus store data:', err);
      set({ isLoadingData: false });
    }
  },

  updateBusPosition: (update) => {
    // update: { busId, lat, lng, speed, heading, timestamp }
    set((state) => {
      const existing = state.liveBuses[update.busId] || {};
      const updatedBus = {
        ...existing,
        _id: update.busId,
        currentLocation: {
          coordinates: [update.lng, update.lat],
        },
        speed: update.speed !== undefined ? update.speed : existing.speed || 30,
        heading: update.heading !== undefined ? update.heading : existing.heading || 0,
        lastSeen: update.timestamp || new Date().toISOString(),
      };

      return {
        liveBuses: {
          ...state.liveBuses,
          [update.busId]: updatedBus,
        },
      };
    });
  },

  setSelectedRoute: (route) => {
    set({ selectedRoute: route });
    if (route?._id) {
      socketService.joinRoute(route._id);
    }
  },

  setActiveFilterRouteId: (routeId) => {
    set({ activeFilterRouteId: routeId });
  },

  setUserLocation: (loc) => {
    set({ userLocation: loc });
  },

  addRoute: (newRoute) => {
    set((state) => ({ routes: [newRoute, ...state.routes] }));
  },

  addStop: (newStop) => {
    set((state) => ({ stops: [newStop, ...state.stops] }));
  },
}));

export default useBusStore;
