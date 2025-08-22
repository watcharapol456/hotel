import { create } from "zustand";
import { DateRange } from "react-day-picker";

interface Guest  {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};


interface BookingState {
  hotelId: string;
  name: string;
  imgURL: string;
  price: number;
  range?: DateRange;
  children: number;
  adult: number;
  room: number;
  totalNight: number;
  vat: number;
  totalPrice : number;
  grandTotal: number;
  guests: Guest[];
  specialRequest: string;
  setBooking: (data: Partial<BookingState>) => void;
}

const useBookingStore = create<BookingState>((set) => ({
  hotelId: "",
  name: "",
  imgURL: "",
  price: 0,
  range: undefined,
  children: 0,
  adult: 0,
  room: 0,
  totalNight: 0,
  guests: [],
  specialRequest: "",
  vat: 0,
  totalPrice : 0,
  grandTotal: 0,
  setBooking: (data) =>
    set((state) => {
      let newData = { ...state, ...data };

      if (newData.range?.from) {
        newData.range.from.setHours(12, 0, 0, 0);
      }
      if (newData.range?.to) {
        newData.range.to.setHours(12, 0, 0, 0);
      }

      return newData;
    }),
}));

export default useBookingStore;
