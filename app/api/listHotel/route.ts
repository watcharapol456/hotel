import { Display_Hotel } from "@/constants/const-hotel";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const search = searchParams.get("search")?.toLowerCase() || "";
  const sort = searchParams.get("sort") || "";
  const location = searchParams.get("location")?.toLowerCase() || "";

  let filteredHotels = [...Display_Hotel];

  if (location) {
    filteredHotels = filteredHotels.filter((item) =>
      item.location.toLowerCase().includes(location)
    );
  }

  if (search) {
    filteredHotels = filteredHotels.filter(
      (item) =>
        item.name.toLowerCase().includes(search) ||
        item.location.toLowerCase().includes(search)
    );
  }

  if (sort === "priceLow") {
    filteredHotels.sort((a, b) => a.price - b.price);
  } else if (sort === "priceHigh") {
    filteredHotels.sort((a, b) => b.price - a.price);
  }

  return NextResponse.json(filteredHotels);
}
