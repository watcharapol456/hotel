"use client";
import Searchbar from "@/components/bar/Searchbar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Type_Menu } from "@/constants/const-type";
import useBookingStore from "@/store/booking-store";
import { IHotelItem, ITypeItem } from "@/types/share";
import Image from "next/image";
import { format } from "date-fns";
import { useState } from "react";
import { Popover } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { PopoverContent, PopoverTrigger } from "@radix-ui/react-popover";
import BookingCalendar from "@/components/Booking/BookingCalendar";
import { useRouter } from "next/navigation";
import Adultbar from "@/components/Booking/Adultbar";
import { Display_Hotel } from "@/constants/const-hotel";
import { Calendar, MapPin } from "lucide-react";
import RecentHotelX from "@/components/displays/recent-hotel-x";
import RecentHotelY from "@/components/displays/recent-hotel-y";

type Props = {
  query: string;
  location: string;
};

export default function HomePage({ query, location }: Props) {
  const router = useRouter();
  const { range } = useBookingStore();
  const [search, setSearch] = useState(query || "");
  const [activeKey, setActiveKey] = useState<string>("Hotel");
  const [selectedLocation, setSelectedLocation] = useState(location || "");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (search.trim() !== "") params.append("search", search);
    if (selectedLocation) params.append("location", selectedLocation);
    router.push(`/Explore?${params.toString()}`);
  };

  return (
    <div className="flex flex-col sm:flex-row w-full h-full">
      <div className="flex-1 flex flex-col px-5 sm:px-10 py-6 sm:py-10 order-2 sm:order-1">
        <Searchbar />
        <h1 className="text-[#2D3DDF] text-3xl sm:text-5xl mt-10 mb-5">
          What Are You Looking For?
        </h1>

        <div className="flex flex-wrap gap-10 sm:gap-24 justify-center items-center w-full">
          {Type_Menu.map((item: ITypeItem) => (
            <div
              key={item.key}
              onClick={() => setActiveKey(item.key)}
              className="flex flex-col items-center cursor-pointer m-4 sm:m-7"
            >
              <div
                className={`
                  flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full transition
                  ${activeKey === item.key ? "bg-blue-500" : "bg-white"}
                `}
              >
                <Image
                  src={item.imgURL}
                  alt={item.key}
                  width={28}
                  height={28}
                  className={`${
                    activeKey === item.key ? "invert brightness-0" : ""
                  }`}
                />
              </div>
              <span
                className={`mt-3 text-sm sm:text-base ${
                  activeKey === item.key
                    ? "font-semibold text-black"
                    : "text-gray-500"
                }`}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mx-2 my-2 w-full">
          <Select
            value={selectedLocation}
            onValueChange={(value) => setSelectedLocation(value)}
          >
            <SelectTrigger className="w-full border-gray-400 py-6 sm:py-7">
              <div className="flex items-center gap-2 text-lg sm:text-xl">
                <MapPin size={24} className="text-gray-600" />
                <SelectValue placeholder="เลือกสถานที่" />
              </div>
            </SelectTrigger>
            <SelectContent className="text-lg sm:text-2xl">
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

        <div className="mx-2 my-2 w-full">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start py-6 sm:py-7 text-lg sm:text-xl"
              >
                <Calendar className="w-5 h-5 text-gray-600" />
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

        <div className="mx-2 my-2 w-full  h-[58px]">
          <Adultbar />
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleSearch}
            className="w-1/2 p-4 sm:p-5 m-5 bg-[#2D3DDF] text-white rounded-md text-2xl"
          >
            Search
          </button>
        </div>

        <div className="text-sm sm:text-base">Recent Searches</div>
        <div>
        
          <div className="block sm:hidden">
            <RecentHotelX />
          </div>

       
          <div className="hidden sm:block">
            <RecentHotelY />
          </div>
        </div>
      </div>

      <div className="relative w-full h-[300px] sm:h-screen sm:w-1/2 order-1 sm:order-2 sm:sticky sm:top-0">
        <Image
          src="/images/home.png"
          alt="home"
          fill
          className="object-cover left-0 top-0"
        />
        <div className="absolute bottom-10 left-5 sm:bottom-40 sm:left-20 text-white sm:w-[80%] lg:w-[60%]">
          <h1 className="text-3xl sm:text-5xl font-bold mb-2 drop-shadow-lg">
            Incredible India
          </h1>
          <p className="mb-4 drop-shadow-md text-base sm:text-xl">
            "For where thy treasure is, here also will thy heart be."
          </p>
          <button className="bg-white/40 px-6 py-2 font-semibold shadow-lg">
            Take Tour
          </button>
        </div>
      </div>
    </div>
  );
}
