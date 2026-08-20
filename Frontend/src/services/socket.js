import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000';

class SocketService {
  constructor() {
    this.socket = null;
    this.subscribers = new Set();
  }

  connectSocket(token) {
    if (this.socket && this.socket.connected) return this.socket;

    try {
      this.socket = io(SOCKET_URL, {
        auth: { token },
        transports: ['websocket', 'polling'],
        reconnectionAttempts: 5,
        timeout: 5000,
      });

      this.socket.on('connect', () => {
        console.log('[Transito Socket] Connected to backend');
      });

      this.socket.on('bus:update', (data) => {
        this.notifySubscribers(data);
      });

      this.socket.on('disconnect', () => {
        console.log('[Transito Socket] Disconnected from backend');
      });
    } catch (err) {
      console.error('[Transito Socket] Connection error:', err);
    }

    return this.socket;
  }

  joinRoute(routeId) {
    if (this.socket && this.socket.connected) {
      this.socket.emit('join:route', { routeId });
    }
  }

  leaveRoute(routeId) {
    if (this.socket && this.socket.connected) {
      this.socket.emit('leave:route', { routeId });
    }
  }

  emitLocation(data) {
    // data: { busId, lat, lng, speed, routeId, occupancy }
    if (this.socket && this.socket.connected) {
      this.socket.emit('location', data);
    }
  }

  onBusUpdate(callback) {
    this.subscribers.add(callback);
    return () => {
      this.subscribers.delete(callback);
    };
  }

  notifySubscribers(data) {
    this.subscribers.forEach((cb) => {
      try {
        cb(data);
      } catch (err) {
        console.error('Error notifying socket subscriber', err);
      }
    });
  }

  disconnectSocket() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }
}

export const socketService = new SocketService();
export default socketService;
