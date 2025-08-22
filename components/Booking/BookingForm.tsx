"use client";
import useBookingStore from "@/store/booking-store";
import React, { useEffect } from "react";

const calNight = (checkIn: Date, checkOut: Date) => {
  const diff = checkOut.getTime() - checkIn.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

const calTotal = (
  checkIn: Date | undefined,
  checkOut: Date | undefined,
) => {
  if (!checkIn || !checkOut) {
    return 0;
  }
  const totalNight = calNight(checkIn, checkOut);
  return totalNight;
};

export default function BookingForm() {
  const price = useBookingStore((state) => state.price);
  const range = useBookingStore((state) => state.range);

  const checkIn = range?.from;
  const checkOut = range?.to;

  const total = calTotal(checkIn, checkOut);

  useEffect(() => {
    useBookingStore.setState({
      totalNight: total,
    });
  }, [checkIn, checkOut]);

  console.log("Check-in:", checkIn, "Check-out:", checkOut, "Total:", total);

  return (
    <div></div>
  );
}
