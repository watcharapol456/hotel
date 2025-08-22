"use client";
import { paymentOptions } from "@/constants/const-payment";
import useBookingStore from "@/store/booking-store";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import PaymentOption from "@/components/Booking/buttonPayment";

export default function BookingList() {
  const { totalPrice, vat, grandTotal } = useBookingStore();
  const [payment, setPayment] = useState<string | null>(null);
  const router = useRouter();

  const handleSelectPayment = (id: string) => {
    setPayment(id);
    router.push("/success");
  };

  return (
    <div className="flex gap-4 p-4 w-full h-full">
      <div className="flex flex-col md:flex-row justify-between gap-6 w-full py-4 sm:m-10">
        <div>
          <Link
            href={"/Explore"}
            className="bg-[#EBEDFF] w-10 h-10 rounded-full flex items-center justify-center cursor-pointer hover:bg-[#d9dcff] transition"
          >
            <Image
              src={"/assets/chevron-left.svg"}
              alt="back"
              width={20}
              height={20}
            />
          </Link>
        </div>

 
        <div className="order-1 md:order-2 w-full md:w-[542px] md:h-[300px] border rounded-lg p-6 shadow-sm space-y-3 bg-white">
          <div className="flex justify-between text-gray-500">
            <span>Base fare</span>
            <span className="text-indigo-400">{totalPrice.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-gray-500">
            <span>Total discount</span>
            <span className="text-indigo-400">0.00</span>
          </div>

          <div className="flex justify-between text-gray-500">
            <span>Price after discount</span>
            <span className="text-indigo-400">{totalPrice.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-gray-500">
            <span>Taxes & service fees</span>
            <span className="text-indigo-400">{vat.toFixed(2)}</span>
          </div>

          <div className="flex justify-between font-semibold text-blue-700 pt-4">
            <span>Total Amount</span>
            <span className="text-blue-700">{grandTotal.toFixed(2)}</span>
          </div>
        </div>

     
        <div className="order-2 md:order-1 flex-1 max-w-2xl space-y-4">
          <h2 className="text-lg font-semibold text-center md:text-left">
            Payment Details
          </h2>

          {paymentOptions.map((opt) => (
            <PaymentOption
              key={opt.id}
              payBy={opt.id}
              label={opt.label}
              icon={opt.icon}
              selected={payment === opt.id}
              onSelect={(payBy) => setPayment(payBy)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
