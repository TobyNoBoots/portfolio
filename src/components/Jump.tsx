"use client";
export const dynamic = "force-dynamic";

import Image from "next/image";
import { Sample } from "@/tools/data.model";

// sample naviation bar
export default function Jump({
  sample,
  index,
  selectedIndex,
  setSelectedIndex,
}: {
  sample: Sample;
  index: number;
  selectedIndex: number;
  setSelectedIndex: Function;
}) {
  // match the selected index to the selected sample index
  const isSelected = index == selectedIndex;

  return (
    <div
      className={`relative aspect-square w-16 sm:w-20 md:w-24 lg:w-28 xl:w-32 rounded-md overflow-hidden cursor-pointer transition-all duration-300 border-2 ${
        isSelected
          ? "border-orange-400 scale-105"
          : "border-transparent opacity-70 hover:opacity-100"
      }`}
      onClick={() => setSelectedIndex(index)}
    >
      <Image
        src={`${sample.thumbnail ? sample.thumbnail : "/dummy.jpg"}`}
        alt={sample.name}
        fill
        sizes="(max-width: 640px) 20vw, (max-width: 1024px) 10vw, 100px"
        className="object-cover"
      />
    </div>
  );
}
