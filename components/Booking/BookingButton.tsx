// BookingButton.tsx
"use client";
import useBookingStore from "@/store/booking-store";
import { BookingProps } from "@/types/share";
import { useRouter } from "next/navigation";
import React from "react";

export default function BookingButton({ price, name, img }: BookingProps) {
  const router = useRouter();
  const { range, children, adult, room, totalNight, setBooking } =
    useBookingStore();

  const handleBooking = () => {
    if (!range?.from || !range?.to) {
      alert("กรุณาเลือกวันที่ Check-in และ Check-out");
      return;
    }
    if (adult <= 0) {
      alert("กรุณาเลือกจำนวนผู้ใหญ่");
      return;
    }
    if (room <= 0) {
      alert("กรุณาเลือกจำนวนห้อง");
      return;
    }
    setBooking({
      price,
      range,
      children,
      adult,
      room,
      totalNight,
      name,
      imgURL: img,
      
    });

    router.push("/Reviewhotel");
  };

  return (
    <button
      onClick={handleBooking}
      className="bg-[#2D3DDF] text-white px-8 py-2 flex items-center justify-center [writing-mode:vertical-rl] rotate-180 cursor-pointer rounded-l-lg"
    >
      Book Now
    </button>
  );
}
