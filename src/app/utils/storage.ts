import { Reservation, User } from '../types/reservation';

const RESERVATIONS_KEY = 'ocean_view_reservations';
const USERS_KEY = 'ocean_view_users';
const CURRENT_USER_KEY = 'ocean_view_current_user';

// Initialize default users
const DEFAULT_USERS: User[] = [
  { username: 'admin', password: 'admin123', role: 'admin' },
  { username: 'staff', password: 'staff123', role: 'staff' },
];

// Initialize users in localStorage if not present
export const initializeUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  if (!users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS));
  }
};

// User authentication
export const authenticateUser = (username: string, password: string): User | null => {
  const usersData = localStorage.getItem(USERS_KEY);
  if (!usersData) return null;
  
  const users: User[] = JSON.parse(usersData);
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return user;
  }
  
  return null;
};

export const getCurrentUser = (): User | null => {
  const userData = localStorage.getItem(CURRENT_USER_KEY);
  return userData ? JSON.parse(userData) : null;
};

export const logout = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

// Reservation CRUD operations
export const getReservations = (): Reservation[] => {
  const data = localStorage.getItem(RESERVATIONS_KEY);
  return data ? JSON.parse(data) : [];
};

export const addReservation = (reservation: Reservation): void => {
  const reservations = getReservations();
  reservations.push(reservation);
  localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(reservations));
};

export const getReservationByNumber = (reservationNumber: string): Reservation | null => {
  const reservations = getReservations();
  return reservations.find(r => r.reservationNumber === reservationNumber) || null;
};

export const updateReservation = (reservationNumber: string, updatedReservation: Reservation): void => {
  const reservations = getReservations();
  const index = reservations.findIndex(r => r.reservationNumber === reservationNumber);
  if (index !== -1) {
    reservations[index] = updatedReservation;
    localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(reservations));
  }
};

export const deleteReservation = (reservationNumber: string): void => {
  const reservations = getReservations();
  const filtered = reservations.filter(r => r.reservationNumber !== reservationNumber);
  localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(filtered));
};

export const generateReservationNumber = (): string => {
  const prefix = 'OVR';
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}${timestamp}${random}`;
};
