export interface Reservation {
  id: string;
  reservationNumber: string;
  guestName: string;
  address: string;
  contactNumber: string;
  roomType: 'Standard' | 'Deluxe' | 'Suite' | 'Ocean View';
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  createdAt: string;
}

export interface User {
  username: string;
  password: string;
  role: 'admin' | 'staff';
}

export const ROOM_RATES: Record<string, number> = {
  'Standard': 5000,
  'Deluxe': 8000,
  'Suite': 12000,
  'Ocean View': 15000,
};
