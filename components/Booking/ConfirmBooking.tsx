"use client";
import useBookingStore from "@/store/booking-store";
import { useRouter } from "next/navigation";
import React from "react";

export default function ConfirmBooking() {
  const router = useRouter();
  const { guests } = useBookingStore();

  const handleConfirm = async () => {
    const isFormValid = guests.every(
      (guest) =>
        guest.firstName.trim() &&
        guest.lastName.trim() &&
        guest.email.trim() &&
        guest.phone.trim()
    );

    if (!isFormValid) {
      alert("กรุณากรอกข้อมูลผู้เข้าพักให้ครบถ้วน");
      return;
    }

    router.push("/payment");
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleConfirm}
        className="bg-[#2D3DDF] text-white w-[280px] h-[62px] rounded"
      >
        Continue
      </button>
    </div>
  );
}
