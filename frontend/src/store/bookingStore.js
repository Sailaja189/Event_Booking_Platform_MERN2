import { create } from 'zustand';

export const useBookingStore = create((set) => ({
  selectedSeats: [],
  eventId: null,
  
  setEventId: (id) => set({ eventId: id }),
  
  toggleSeat: (seatNumber) => set((state) => ({
    selectedSeats: state.selectedSeats.includes(seatNumber)
      ? state.selectedSeats.filter(s => s !== seatNumber)
      : [...state.selectedSeats, seatNumber]
  })),
  
  clearSeats: () => set({ selectedSeats: [], eventId: null })
}));
