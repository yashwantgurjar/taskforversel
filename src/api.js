import axios from 'axios';

// Base API instance
export const api = axios.create({
  baseURL: 'http://localhost:5000', // Make sure backend is running here
  headers: {
    'Content-Type': 'application/json'
  }
});

