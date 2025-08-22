"use client";
import { Sidebar_Menu } from "@/constants/const-sidebar";
import { ISidebarItem } from "@/types/share";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div
      className="
        fixed bottom-0 left-0 w-full h-[100px] bg-[#2D3DDF] 
        flex flex-row items-center  rounded-t-[50px]
        sm:top-0 sm:left-0 sm:w-[150px] sm:h-full sm:flex-col sm:items-center sm:justify-start sm:rounded-r-[50px] sm:rounded-t-none
        z-50
      "
    >

      <div className="hidden sm:block mt-6 mb-10">
        <Image src={"/images/Group335.png"} alt="Logo" width={40} height={40} />
      </div>

      <div className="flex flex-row flex-1 justify-around sm:m-10 sm:flex-col sm:items-center ">
        {Sidebar_Menu.map((item: ISidebarItem) => {
          const isActive = pathname === item.route;
          return (
            <Link
              key={item.label}
              href={item.route}
              className={`
                flex flex-col items-center justify-center
                ${isActive ? "text-[#2D3DDF] bg-white" : "text-white"}
                w-12 h-12 sm:w-16 sm:h-16 rounded-full transition
              `}
            >
              <Image
                src={item.imgURL}
                alt={item.label}
                width={28}
                height={28}
                className={isActive ? "blue-filter" : ""}
              />
              <span className="text-[10px] sm:text-xs mt-1">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
