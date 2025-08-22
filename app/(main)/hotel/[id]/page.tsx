import { notFound } from "next/navigation";
import Image from "next/image";
import { Display_Hotel } from "@/constants/const-hotel";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import BookingButton from "@/components/Booking/BookingButton";
import Bookingcontanier from "@/components/Booking/Bookingcontanier";
import { Car, Coffee, Dumbbell, Wifi } from "lucide-react";

interface HotelPageProps {
  params: { id: string };
}

export default async function HotelDetailPage({ params }: HotelPageProps) {
  const { id } = await params;
  const hotel = Display_Hotel.find((h) => h.Id.toString() === id);

  if (!hotel) {
    return notFound();
  }

  return (
    <div className="m-5 ">
      <div className="flex w-full flex-row items-center gap-3 p-2 ">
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

      <div className="w-full">
        <Bookingcontanier query="" location={hotel.location}></Bookingcontanier>
      </div>

      <div className="flex flex-col md:flex-row w-full gap-6 p-4 mt-56 sm:mt-0">
        <div className="md:basis-[70%]">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 ">
            <div className="col-span-2 row-span-2">
              <Image
                src={hotel.imgURL1}
                alt={hotel.name}
                width={800}
                height={400}
                className="w-full h-60 md:h-full object-cover rounded-lg"
              />
            </div>
            <Image
              src={hotel.imgURL2}
              alt={hotel.name}
              width={400}
              height={200}
              className="w-full h-28 md:h-full object-cover rounded-lg"
            />
            <Image
              src={hotel.imgURL3}
              alt={hotel.name}
              width={400}
              height={200}
              className="w-full h-28 md:h-full object-cover rounded-lg"
            />
          </div>

          <div className="mt-4 flex flex-col md:flex-row md:justify-between">
            <div>
              <h1 className="text-xl md:text-2xl font-bold">{hotel.name}</h1>
              <p className="text-gray-600 mt-1">{hotel.location}</p>
            </div>
            <div className="mt-2  border-2 border-[#2D3DDF] p-2 rounded-md">
              <span className="text-lg md:text-xl text-[#2D3DDF] font-semibold">
                From {hotel.price.toLocaleString()} BAHT
              </span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row my-4 gap-4">
            <div className="flex border-2 border-gray-300 rounded-lg">
              <div className="w-1/3">
                <Image
                  src={hotel.imgURL1}
                  alt={hotel.name}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover rounded-l-lg"
                />
              </div>
              <div className="flex-1 p-3 flex flex-col justify-center">
                <p className="text-gray-700">{hotel.typeroom}</p>
                <p className="text-[#2D3DDF] font-bold">
                  {hotel.price.toLocaleString()} BAHT/night
                </p>
              </div>
              <BookingButton
                hotelid={hotel.Id}
                price={hotel.price}
                name={hotel.name}
                img={hotel.imgURL1}
              />
            </div>

            <div className="flex border-2 border-gray-300 rounded-lg">
              <div className="w-1/3">
                <Image
                  src={hotel.imgURL1}
                  alt={hotel.name}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover rounded-l-lg"
                />
              </div>
              <div className="flex-1 p-3 flex flex-col justify-center">
                <p className="text-gray-700">{hotel.typeroomD}</p>
                <p className="text-[#2D3DDF] font-bold">
                  {hotel.priceD.toLocaleString()} BAHT/night
                </p>
              </div>
              <BookingButton
                hotelid={hotel.Id}
                price={hotel.priceD}
                name={hotel.name}
                img={hotel.imgURL1}
              />
            </div>
          </div>
        </div>

        <div className="md:basis-[30%]">
          <div className="p-4 rounded-lg shadow-sm shadow-gray-300">
            <div className="flex items-center gap-3">
              <div className="relative inline-block">
                <Image
                  src={"/images/Path318.png"}
                  alt="review"
                  width={60}
                  height={30}
                  className="block"
                />
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-base font-bold text-white">
                  8.4
                </span>
              </div>
              <div>
                <p className="font-semibold">Excellent</p>
                <p className="text-sm text-blue-400">6879 Reviews</p>
              </div>
            </div>

            <div className="mt-3 space-y-2 text-base">
              <div className="flex items-center justify-between">
                <span>Housekeeping</span>
                <span className="text-yellow-400">★★★★☆</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Food</span>
                <span className="text-yellow-400">★★★★☆</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Service</span>
                <span className="text-yellow-400">★★★☆☆</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Staff</span>
                <span className="text-yellow-400">★★★★☆</span>
              </div>
            </div>

            <div className="mt-4">
              <p className="font-medium mb-2">Services</p>
              <div className="flex gap-3 text-3xl justify-center">
                <div className="p-2 bg-white rounded-lg shadow-sm">
                  <Car size={22} />
                </div>
                <div className="p-2 bg-white rounded-lg shadow-sm">
                  <Dumbbell size={22} />
                </div>
                <div className="p-2 bg-white rounded-lg shadow-sm">
                  <Coffee size={22} />
                </div>
                <div className="p-2 bg-white rounded-lg shadow-sm">
                  <Wifi size={22} />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4">
            <Image
              src={"/images/Group451.png"}
              alt="advertisement"
              width={30}
              height={30}
            />
            <span className="text-sm md:text-lg text-[#2D3DDF]">
              This property is in high demand today.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
