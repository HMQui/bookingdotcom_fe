'use client";'

import React from "react";
import Image from "next/image";

interface SingerCardProps {
  imageUrl?: string;
  name?: string;
  subtitle?: string;
  onClick?: () => void;
}

const SingerCard = ({
  imageUrl = "https://placehold.co/75x75",
  name = "Adele",
  subtitle = "5 May, New York",
  onClick,
}: SingerCardProps) => {
 return (
   <div
     onClick={onClick}
     className="
      w-full sm:w-72
      p-2 sm:pl-1 sm:pr-4 sm:py-1
      bg-neutral-900 rounded-xl
      outline-1 outline-offset-1 outline-neutral-800
      inline-flex items-center gap-2 sm:gap-3
      cursor-pointer hover:bg-neutral-800 transition-colors
    "
   >
     <Image
       className="size-16 sm:size-20 rounded-[10px] object-cover shrink-0"
       src={imageUrl}
       alt={name}
       width={80}
       height={80}
     />

     <div className="flex-1 min-w-0 flex flex-col gap-1">
       <div className="text-white text-base sm:text-lg font-medium font-['Inter'] truncate">
         {name}
       </div>

       <div className="text-neutral-100 text-xs sm:text-sm font-normal font-['Inter'] line-clamp-2">
         {subtitle}
       </div>
     </div>
   </div>
 );
};

export default SingerCard;
