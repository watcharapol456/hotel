import DisplaysHotelPage from "@/components/displays/displays-hotel";
import React from "react";

export default async function Page({
  searchParams,
}: {
  searchParams: {
    query?: string;
    sort?: string;
    location?: string;
  };
}) {
  const params = await searchParams;
  const query = params?.query || "";
  const sort = params?.sort || "default";
  const location = params?.location || "";

  return (
    <div>
      <DisplaysHotelPage query={query} sort={sort} location={location} />
    </div>
  );
}
