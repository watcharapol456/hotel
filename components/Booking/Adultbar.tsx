"use client";

import React from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "../ui/button";
import useBookingStore from "@/store/booking-store";
import { Users } from "lucide-react";

export default function Adultbar() {
  const { adult, children, room, setBooking } = useBookingStore();

  const summary = `${adult} adult${adult > 1 ? "s" : ""} · ${room} room${
    room > 1 ? "s" : ""
  }${children > 0 ? ` · ${children} child${children > 1 ? "ren" : ""}` : ""}`;

  const update = (field: "adult" | "children" | "room", value: number) =>
    setBooking({ [field]: value });

  return (
    <div className="w-full h-full">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-full h-full flex items-center gap-2 justify-start"
          >
            <Users className="text-gray-600 w-6 h-6" />
            <span className="truncate text-lg">{summary}</span>
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-full space-y-4">
          <div className="flex justify-between items-center">
            <p className="font-medium">Room</p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => update("room", Math.max(1, room - 1))}
              >
                -
              </Button>
              <span>{room}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => update("room", room + 1)}
              >
                +
              </Button>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium">Adult</p>
              <p className="text-xs text-gray-500">Ages 18 or above</p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => update("adult", Math.max(1, adult - 1))}
              >
                -
              </Button>
              <span>{adult}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => update("adult", adult + 1)}
              >
                +
              </Button>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium">Children</p>
              <p className="text-xs text-gray-500">Ages 0–17</p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => update("children", Math.max(0, children - 1))}
              >
                -
              </Button>
              <span>{children}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => update("children", children + 1)}
              >
                +
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
