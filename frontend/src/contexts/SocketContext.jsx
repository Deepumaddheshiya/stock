import { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const SocketContext = createContext();

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within SocketProvider');
  }
  return context;
};

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated && user) {
      const token = localStorage.getItem('token');
      const newSocket = io(import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000', {
        auth: { token }
      });

      newSocket.on('connect', () => {
        console.log('Socket connected');
        newSocket.emit('subscribe:dashboard');
        newSocket.emit('subscribe:task-queue');
      });

      newSocket.on('disconnect', () => {
        console.log('Socket disconnected');
      });

      newSocket.on('alert:low-stock', (data) => {
        toast.error(`Low stock alert: ${data.products.length} product(s) need attention`, {
          duration: 5000
        });
      });

      newSocket.on('product:updated', () => {
        // Trigger refresh in components
        window.dispatchEvent(new Event('product-updated'));
      });

      newSocket.on('stock:move', () => {
        window.dispatchEvent(new Event('stock-move-updated'));
      });

      newSocket.on('dashboard:update', () => {
        window.dispatchEvent(new Event('dashboard-update'));
      });

      setSocket(newSocket);

      return () => {
        newSocket.close();
      };
    }
  }, [isAuthenticated, user]);

  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
};

