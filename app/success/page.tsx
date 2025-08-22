import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function SuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center px-4">

      <div className="relative w-[350px] h-[250px] mb-6 sm:w-[800px] sm:h-[480px]">
        <Image
          src="/images/Frame32.png"
          alt="success"
          fill
          className="object-contain"
        />
      </div>

   
      <h1 className="text-2xl font-bold text-[#2D3DDF]">
        Booking Successfully completed
      </h1>
      <p className="text-gray-500 mt-2">
        Your trip schedule is ready, please check under profile.
      </p>

  
      <Link
        href={"/"}
        className="mt-6 bg-[#2D3DDF] text-white px-8 py-4  hover:bg-blue-700 transition"
      >
        Home
      </Link>
    </div>
  );
}
