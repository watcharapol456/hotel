"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { IHotelItem } from "@/types/share";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { Input } from "../ui/input";
import { useDebounce } from "use-debounce";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { Display_Hotel } from "@/constants/const-hotel";
import { ScrollBar } from "../ui/scroll-area";

type Props = {
  query: string;
  sort: string;
  location: string;
};

export default function DisplaysHotelPage({ query, sort, location }: Props) {
  const router = useRouter();
  const [search, setSearch] = useState(query);
  const [debouncedSearch] = useDebounce(search, 500);
  const [hotelList, setHotelList] = useState<IHotelItem[]>([]);
  const [recommendHotels, setRecommendHotels] = useState<IHotelItem[]>([]);
  const [sortBy, setSortBy] = useState(sort || "");
  const [selectedLocation, setSelectedLocation] = useState(location || "");

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const params = new URLSearchParams();
        if (debouncedSearch.trim() !== "")
          params.append("search", debouncedSearch);
        if (sortBy) params.append("sort", sortBy);
        if (selectedLocation) params.append("location", selectedLocation);

        const url = `/api/listHotel?${params.toString()}`;
        const res = await fetch(url);
        const data = await res.json();
        setHotelList(data);

        router.push(`/Explore?${params.toString()}`);
      } catch (error) {
        console.error("Error fetching hotels:", error);
      }
    };

    fetchHotels();
  }, [debouncedSearch, sortBy, selectedLocation]);

  useEffect(() => {
    const fetchSidebarHotels = async () => {
      const res = await fetch("/api/listHotel");
      const data = await res.json();
      setRecommendHotels(data);
    };
    fetchSidebarHotels();
  }, []);

  return (
    <div className="flex flex-col md:flex-row h-screen ">
      <div className="basis-full md:basis-[84%] m-1 pb-[120px] ">
        <div className="flex w-full flex-row items-center gap-3 p-2">
          <Link
            href={"/"}
            className="bg-[#EBEDFF] w-[50px] h-[50px] rounded-full flex items-center justify-center shadow-md cursor-pointer hover:bg-[#d9dcff] transition"
          >
            <Image
              src={"/assets/chevron-left.svg"}
              alt="back"
              width={24}
              height={24}
            />
          </Link>

          <div className="flex items-center gap-2 flex-1">
            <Input
              type="text"
              value={search}
              placeholder="Search city, country, place for travel advisory"
              className="w-full h-11 bg-[#EBEDFF] rounded-sm px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-none"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="block md:hidden px-2 mt-4">
          <h4 className="font-semibold mb-2">Recommended</h4>
          <ScrollArea className="w-[420px] overflow-x-auto">
            <div className="flex w-max">
              {recommendHotels.map((hotel) => (
                <div key={hotel.Id} className="flex-shrink-0 w-40 mr-4 mb-4">
                  <Image
                    src={hotel.imgURL1}
                    alt={hotel.name}
                    width={160}
                    height={100}
                    className="w-full h-24 object-cover rounded-lg"
                  />
                  <span className="block mt-1 text-sm">{hotel.name}</span>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
        <div className="w-full mx-2 mt-5 flex flex-col md:flex-row md:items-center md:justify-between">
          <h1 className="text-2xl text-black mb-3 md:mb-0">
            Best places to enjoy your stay
          </h1>

          <div className="flex gap-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="p-2 border border-[#2D3DDF] rounded-md w-40"
            >
              <option value="">Sort By</option>
              <option value="priceLow">Price: Low → High</option>
              <option value="priceHigh">Price: High → Low</option>
            </select>

            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="p-2 border border-[#2D3DDF] rounded-md w-40"
            >
              <option value="">Filter</option>
              {Display_Hotel.map((loc) => (
                <option key={loc.name} value={loc.location}>
                  {loc.location}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
          {hotelList.length > 0 ? (
            hotelList.map((item: IHotelItem) => (
              <div
                key={item.Id}
                className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition bg-white"
              >
                <Image
                  src={item.imgURL1}
                  alt={item.name}
                  width={400}
                  height={250}
                  className="w-full h-48 object-cover"
                />

                <div className="p-3 flex flex-col gap-2">
                  <h2 className="text-lg font-semibold">{item.name}</h2>

                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600">
                      Price starts from {item.price.toLocaleString()} THB
                    </p>
                    <Link href={`/hotel/${item.Id}`}>
                      <Button
                        variant="outline"
                        className="text-[#2D3DDF] text-sm rounded-sm shadow-md p-5"
                      >
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-3 text-center text-gray-500">
              No hotels found
            </p>
          )}
        </div>
      </div>

      <ScrollArea className="hidden md:block basis-[16%] p-4 border-l overflow-y-auto sm:sticky sm:top-[130px] sm:h-[calc(100vh-130px)]">
        <h4 className="font-semibold mb-3">Recommend</h4>
        {recommendHotels.map((item) => (
          <div key={item.Id} className="mb-4">
            <Image
              src={item.imgURL1}
              alt={item.name}
              width={150}
              height={100}
              className="w-full h-24 object-cover rounded"
            />
            <span className="block mt-1 text-sm">{item.name}</span>
          </div>
        ))}
      </ScrollArea>
    </div>
  );
}
