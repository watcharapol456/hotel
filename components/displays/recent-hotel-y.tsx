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

export default function RecentHotelY() {
  return (
    <div className="space-y-4">
      {Display_Hotel.map((hotel) => (
        <div
          key={hotel.Id}
          className="flex border border-gray-300 rounded-lg overflow-hidden shadow-sm"
        >
   
          <div className="w-1/3">
            <Image
              src={hotel.imgURL1}
              alt={hotel.name}
              width={400}
              height={300}
              className="w-full h-full object-cover"
            />
          </div>


          <div className="flex-1 p-4">
            <h2 className="text-lg font-semibold">{hotel.name}</h2>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <div className="flex text-yellow-400">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400" />
                ))}
                <Star className="w-4 h-4" />
              </div>
              <span className="px-2 py-0.5 bg-red-500 text-white rounded-full text-xs font-bold">
                4.9
              </span>
              <span>1366 Reviews</span>
            </div>

            <p className="mt-2 text-gray-500 text-sm">Amenities</p>
            <div className="flex gap-2 mt-1">
              <div className="p-2 bg-gray-100 rounded-xl">
                <Car size={18} />
              </div>
              <div className="p-2 bg-gray-100 rounded-xl">
                <Coffee size={18} />
              </div>
              <div className="p-2 bg-gray-100 rounded-xl">
                <Wifi size={18} />
              </div>
              <div className="p-2 bg-gray-100 rounded-xl">
                <Dumbbell size={18} />
              </div>
              <div className="p-2 bg-gray-100 rounded-xl">
                <MoreHorizontal size={18} />
              </div>
            </div>

            <p className="mt-3 text-lg font-bold text-[#2D3DDF]">
              {hotel.priceD.toLocaleString()}/night
            </p>
          </div>

          <Link href={`/hotel/${hotel.Id}`} className="flex">
            <Button className="h-full rounded-l-none bg-[#2D3DDF] hover:bg-blue-800 text-white px-6 text-sm font-semibold transition-all flex items-center justify-center">
              <span className="transform rotate-90 whitespace-nowrap">
                Book Now
              </span>
            </Button>
          </Link>
        </div>
      ))}
    </div>
  );
}
