"use client";
import useBookingStore from "@/store/booking-store";
import Image from "next/image";
import { format } from "date-fns";
import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import ConfirmBooking from "@/components/Booking/ConfirmBooking";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Display_Hotel } from "@/constants/const-hotel";
import { IHotelItem } from "@/types/share";
import { Popover, PopoverTrigger } from "@radix-ui/react-popover";
import { Button } from "@/components/ui/button";
import { PopoverContent } from "@/components/ui/popover";
import BookingCalendar from "@/components/Booking/BookingCalendar";
import Adultbar from "@/components/Booking/Adultbar";
import { useRouter, useSearchParams } from "next/navigation";

type Props = {
  query?: string;
  location?: string;
};

export default function ReviewHotelPage({ query = "", location = "" }: Props) {
  const {
    price,
    range,
    children,
    adult,
    room,
    totalNight,
    name,
    imgURL,
    setBooking,
  } = useBookingStore();

  const totalGuests = adult + children;
  const totalPrice = price * totalNight * room;
  const vat = Number((totalPrice * 0.07).toFixed(2));
  const grandTotal = totalPrice + vat;
  const router = useRouter();
  const searchParams = useSearchParams();
  const booking = useBookingStore((state) => state);

  const [selectedLocation, setSelectedLocation] = useState(location);
  const [search, setSearch] = useState(query);
  const [guests, setGuests] = useState(
    Array.from({ length: totalGuests }, () => ({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
    }))
  );

  const [specialRequest, setSpecialRequest] = useState("");

  useEffect(() => {
    setBooking({ vat, grandTotal, guests, specialRequest, totalPrice });
  }, [vat, grandTotal, guests, specialRequest, setBooking, totalPrice]);

  useEffect(() => {
    if (!booking.imgURL) {
      router.push("/Explore");
    }
  }, []);

  const handleGuestChange = (index: number, field: string, value: string) => {
    const updated = [...guests];
    (updated[index] as any)[field] = value;
    setGuests(updated);
  };

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (search.trim()) params.append("search", search);
    if (selectedLocation) params.append("location", selectedLocation);

    router.push(`/Explore?${params.toString()}`);
  };

  return (
    <div className="flex flex-col">
      {/* HEADER SEARCH BAR */}
      <div className="flex w-full flex-col gap-3 p-2 bg-[#F4F7FF]">
        <div className="flex w-full flex-row items-center gap-3 p-2">
          <Link
            href={"/Explore"}
            className="bg-[#EBEDFF] w-[40px] h-[40px] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#d9dcff] transition"
          >
            <Image
              src={"/assets/chevron-left.svg"}
              alt="back"
              width={20}
              height={20}
            />
          </Link>

          <div className="flex-1">
            <Input
              type="text"
              placeholder="Search city, country, place for travel advisory"
              className="w-full h-10 bg-[#EBEDFF] rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-none"
            />
          </div>
        </div>

        {/* Filter Section */}
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 m-2 md:m-5">
            {/* Location Select */}
            <div className="col-span-12 md:col-span-3 bg-white">
              <Select>
                <SelectTrigger className="w-full min-h-[52px]">
                  <SelectValue placeholder="Where are you going?" />
                </SelectTrigger>
                <SelectContent>
                  {Display_Hotel.map((item: IHotelItem) => (
                    <SelectItem key={item.Id} value={item.location}>
                      <div className="flex items-center gap-2 text-base md:text-lg">
                        {item.location}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date Picker */}
            <div className="col-span-12 md:col-span-4">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full min-h-[52px] justify-start text-sm md:text-base"
                  >
                    {range?.from ? (
                      range.to ? (
                        <>
                          {format(range.from, "EEE dd, MMM, yyyy")} -{" "}
                          {format(range.to, "EEE dd, MMM, yyyy")}
                        </>
                      ) : (
                        format(range.from, "EEE dd, MMM, yyyy")
                      )
                    ) : (
                      <span>เลือกวันเช็คอิน - เช็คเอาท์</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent>
                  <BookingCalendar />
                </PopoverContent>
              </Popover>
            </div>

            {/* Guest + Room */}
            <div className="col-span-12 md:col-span-3">
              <div className="h-[52px] flex items-center w-full">
                <Adultbar />
              </div>
            </div>

            {/* Search Btn */}
            <div className="col-span-12 md:col-span-2">
              <button
                onClick={handleSearch}
                className="w-full px-6 bg-[#2D3DDF] text-white rounded-md min-h-[52px]"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Section */}
      <div className="flex flex-col md:grid md:grid-cols-3 gap-6 m-3 md:m-5">
        {/* LEFT SIDE */}
        <div className="md:col-span-2 space-y-6">
          {/* Hotel Info */}
          <div>
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 justify-between p-4 md:p-6">
              <div className="flex flex-col space-y-4">
                <h1 className="text-2xl md:text-4xl font-bold">
                  Review your booking
                </h1>
                <div className="flex flex-row items-center gap-2 md:gap-4">
                  <h2 className="text-xl md:text-3xl text-[#2D3DDF] font-semibold">
                    Holiday In Resort
                  </h2>
                  <span className="text-yellow-400 text-lg md:text-2xl">
                    ★★★★☆
                  </span>
                </div>
                <h3 className="text-base md:text-lg font-semibold">{name}</h3>
                <p className="text-sm text-gray-500">
                  This hotel is reviewed by global firm
                </p>
              </div>
              <Image
                src={imgURL}
                alt="Hotel Image"
                width={220}
                height={140}
                className="rounded-lg object-cover w-full md:w-[220px] h-auto"
              />
            </div>
          </div>

          {/* Checkin/out Summary */}
          <div>
            <div className="flex flex-col md:flex-row justify-between rounded-lg bg-[#F4F7FF] p-4 gap-4 md:gap-10">
              <div className="flex flex-row items-center justify-between sm:w-1/2">
                <div className="flex flex-col">
                  <p>Check-in</p>
                  <p className="font-bold text-lg md:text-xl">
                    {range?.from ? format(range.from, "EEEE dd, MMM") : "-"}
                  </p>
                  <p className="text-sm text-gray-500">10:00 am</p>
                </div>
                <div className="flex justify-center">
                  <div className="flex items-center justify-center bg-[#B7BCF3] px-6 py-2 rounded-sm">
                    <p className="font-semibold text-base md:text-lg text-[#2D3DDF]">
                      {totalNight} night
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-row items-center justify-between sm:w-1/2">
                <div className="flex flex-col">
                  <p>Check-out</p>
                  <p className="font-bold text-lg md:text-xl">
                    {range?.to ? format(range.to, "EEEE dd, MMM") : "-"}
                  </p>
                  <p className="text-sm text-gray-500">10:00 am</p>
                </div>
                <div className="flex items-center">
                  <p className="font-bold text-base md:text-xl">
                    {adult} Adult - {room} Room
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Guest Form */}
          <form className="space-y-6">
            <h2 className="text-lg font-semibold">Guest Details</h2>
            {guests.map((guest, index) => (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6"
              >
                <Input
                  type="text"
                  placeholder="First Name"
                  value={guest.firstName}
                  onChange={(e) =>
                    handleGuestChange(index, "firstName", e.target.value)
                  }
                />
                <Input
                  type="text"
                  placeholder="Last Name"
                  value={guest.lastName}
                  onChange={(e) =>
                    handleGuestChange(index, "lastName", e.target.value)
                  }
                />
                <Input
                  type="email"
                  placeholder="E-mail address"
                  value={guest.email}
                  onChange={(e) =>
                    handleGuestChange(index, "email", e.target.value)
                  }
                />
                <Input
                  type="text"
                  placeholder="Mobile number"
                  value={guest.phone}
                  onChange={(e) =>
                    handleGuestChange(index, "phone", e.target.value)
                  }
                />
              </div>
            ))}

            <div>
              <h3 className="font-medium mb-2">Special Request (optional)</h3>
              <Textarea
                placeholder="Write your request here..."
                value={specialRequest}
                onChange={(e) => setSpecialRequest(e.target.value)}
              />
            </div>
          </form>
        </div>

        {/* RIGHT SIDE */}
        <div className="md:col-span-1 space-y-6">
          <div className="space-y-4 p-4 bg-white rounded-lg shadow-sm">
            <p>
              1 room X {totalNight} night{" "}
              <span className="float-right text-[#B7BCF3]">
                {totalPrice.toLocaleString()}
              </span>
            </p>
            <p>
              Total discount{" "}
              <span className="float-right text-[#B7BCF3]">0.00</span>
            </p>
            <p>
              Price after discount{" "}
              <span className="float-right text-[#B7BCF3]">
                {totalPrice.toLocaleString()}
              </span>
            </p>
            <p>
              Taxes & service fees{" "}
              <span className="float-right text-[#B7BCF3]">
                {vat.toFixed(2)}
              </span>
            </p>

            <p className="font-bold text-lg">
              Total Amount{" "}
              <span className="float-right text-blue-600">
                {grandTotal.toLocaleString()}
              </span>
            </p>
          </div>

          <Card className="rounded-2xl shadow-md border border-gray-200 p-4">
            <CardContent className="space-y-3 p-5">
              <h2 className="text-lg font-semibold text-gray-900">
                Cancellation Charges
              </h2>
              <p className="text-sm font-semibold text-gray-800">
                Non Refundable
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Penalty may be charged by the airline &amp; by MMT based on how
                close to departure date you cancel.
              </p>
              <button className="text-sm font-semibold text-gray-900 hover:underline">
                VIEW POLICY
              </button>
            </CardContent>
          </Card>
        </div>
        <div className="flex w-full justify-center sm:justify-start ">
          <ConfirmBooking />
        </div>
      </div>
    </div>
  );
}
