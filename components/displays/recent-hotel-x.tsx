"use client";
import React from "react";
import Image from "next/image";
import { Display_Hotel } from "@/constants/const-hotel";
import {
  Car,
  Coffee,
  Dumbbell,
  MoreHorizontal,
  Star,
  Wifi,
} from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";

export default function RecentHotel() {
  return (
    <div className="space-y-4">
      <ScrollArea className="w-[400px] rounded-md">
        <div className="flex w-max gap-4 sm:w-full">
          {Display_Hotel.map((hotel) => (
            <div
              key={hotel.Id}
              className="w-[250px] rounded-xl shadow-md overflow-hidden border border-gray-200 flex-shrink-0"
            >
              <div className="relative h-[160px] w-full">
                <Image
                  src={hotel.imgURL1}
                  alt={hotel.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-4">
                <h2 className="text-base font-semibold line-clamp-2 min-h-[48px]">
                  {hotel.name}
                </h2>

                <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                  <div className="flex text-yellow-400">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400" />
                    ))}
                    <Star className="w-4 h-4" />
                  </div>
                  <span className="px-2 py-0.5 bg-red-500 text-white rounded-full text-xs font-bold">
                    4.9
                  </span>
                  <span className="text-xs">1366 Reviews</span>
                </div>

                <p className="mt-3 text-gray-500 text-sm">Amenities</p>
                <div className="flex gap-2 mt-2">
                  <div className="p-2 bg-gray-100 rounded-xl">
                    <Car size={16} />
                  </div>
                  <div className="p-2 bg-gray-100 rounded-xl">
                    <Coffee size={16} />
                  </div>
                  <div className="p-2 bg-gray-100 rounded-xl">
                    <Wifi size={16} />
                  </div>
                  <div className="p-2 bg-gray-100 rounded-xl">
                    <Dumbbell size={16} />
                  </div>
                  <div className="p-2 bg-gray-100 rounded-xl">
                    <MoreHorizontal size={16} />
                  </div>
                </div>

                <p className="mt-3 text-base font-bold text-[#2D3DDF]">
                  {hotel.priceD.toLocaleString()}/night
                </p>
              </div>

              <div className="mt-10">
                <Link href={`/hotel/${hotel.Id}`}>
                  <Button className="w-full rounded-none rounded-b-xl bg-[#2D3DDF] hover:bg-blue-800 text-white font-semibold ">
                    Book Now
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
