"use client";

import React from "react";
import { Calendar } from "../ui/calendar";
import useBookingStore from "@/store/booking-store";

export default function BookingCalendar() {
  const range = useBookingStore((state) => state.range);
  const setBooking = useBookingStore((state) => state.setBooking);

  return (
    <div>
      <Calendar
        mode="range"
        selected={range}
        onSelect={(newRange) => setBooking({ range: newRange })}
        className="rounded-md border shadow-sm"
        captionLayout="dropdown"
      />
    </div>
  );
}
