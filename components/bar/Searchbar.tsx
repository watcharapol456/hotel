"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Input } from "../ui/input";

export default function Searchbar() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim() !== "") {
      router.push(`/Explore?query=${encodeURIComponent(search)}`);
    } else {
      router.push(`/Explore`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <Input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search city, country, place for travel advisory"
        className="w-full h-11 bg-[#EBEDFF] rounded-sm px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-none"
      />
  
    </form>
  );
}
