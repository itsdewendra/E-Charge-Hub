export const CLIENT_URL =
  import.meta.env.VITE_CLIENT_URL ||
  (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173');

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
