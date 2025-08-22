"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { createBooking } from "@/actions/Booking";
import useBookingStore from "@/store/booking-store";

interface Props {
  payBy: string;
  label: string;
  icon: string;
  selected: boolean;
  onSelect: (payBy: string) => void;
}

export default function PaymentOption({
  payBy,
  label,
  icon,
  selected,
  onSelect,
}: Props) {
  const router = useRouter();
  const {
    name,
    imgURL,
    range,
    children,
    adult,
    room,
    totalNight,
    vat,
    grandTotal,
    guests,
    specialRequest,
    totalPrice,
  } = useBookingStore();

  const handleClick = async () => {
    onSelect(payBy);

    try {
      const data = {
        name,
        imgURL,
        checkIn: range?.from,
        checkOut: range?.to,
        children,
        adult,
        room,
        totalNight,
        totalPrice,
        vat,
        grandTotal,
        guests,
        specialRequest,
        payment: payBy,
      };

      console.log("Sending data:", data);
      const res = await createBooking(data);
      console.log("DEBUG res:", res);

      router.push("/success");
    } catch (error) {
      console.error("Error confirm booking:", error);
      alert("Booking failed, please try again.");
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`flex w-full items-center gap-3 border rounded-lg p-6 text-left transition-all
        ${
          selected
            ? "border-blue-600 shadow-md scale-105 p-8"
            : "hover:border-blue-400"
        }`}
    >
      <Image src={icon} alt={label} width={40} height={40} />
      <span>{label}</span>
      {selected && <ChevronRight className="ml-auto text-blue-600 w-8 h-8" />}
    </button>
  );
}
