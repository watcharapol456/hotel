"use client";
import useBookingStore from "@/store/booking-store";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import BookingCalendar from "./BookingCalendar";
import BookingForm from "./BookingForm";
import Adultbar from "./Adultbar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "../ui/button";
import { format } from "date-fns";
import { Display_Hotel } from "@/constants/const-hotel";
import { IHotelItem } from "@/types/share";

type Props = {
  query?: string;
  location?: string;
};

export default function Bookingcontanier({ query = "", location = "" }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hotelid = searchParams.get("hotelid");
  const price = searchParams.get("price");

  const { range } = useBookingStore();

  const [selectedLocation, setSelectedLocation] = useState(location);
  const [search, setSearch] = useState(query);

  useEffect(() => {
    useBookingStore.setState({
      price: Number(price) || 0,
      children: 0,
      adult: 1,
    });
  }, [hotelid, price]);

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (search.trim()) params.append("search", search);
    if (selectedLocation) params.append("location", selectedLocation);

    router.push(`/Explore?${params.toString()}`);
  };

  return (
    <div className="grid grid-cols-12 gap-5 m-5 h-14 items-center">
      <div className="col-span-12 md:col-span-3 bg-white">
        <Select>
          <SelectTrigger className="w-full min-h-[52px]">
            <SelectValue placeholder="Where are you going?"   className="text-lg"/>
          </SelectTrigger>
          <SelectContent>
            {Display_Hotel.map((item: IHotelItem) => {
              return (
                <SelectItem key={item.Id} value={item.location}>
                  <div className="flex items-center gap-2 text-lg sm:text-xl">
                    <div>{item.location}</div>
                  </div>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </div>

      <div className="col-span-12 md:col-span-4">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full min-h-[52px] justify-start text-xl"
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

      <div className="col-span-12 md:col-span-3">
        <div className="h-[52px] flex items-center w-full">
          <Adultbar />
        </div>
      </div>

      <div className="col-span-12 md:col-span-2">
        <button
          onClick={handleSearch}
          className="w-full px-6 bg-[#2D3DDF] text-white rounded-md min-h-[52px]"
        >
          Search
        </button>
      </div>

      <BookingForm />
    </div>
  );
}
