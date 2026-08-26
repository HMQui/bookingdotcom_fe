"use client";

import StopwatchIcon from "@/components/icons/time/StopwatchIcon";
import CalendarIcon from "@/components/icons/time/CalendarIcon";
import MapPointIcon from "@/components/icons/map_location/MapPointIcon";
import Image from "next/image";

interface EventCardProps {
  imageUrl: string;
  title: string;
  date: string;
  location: string;
  price: number | string;
  timeLeft?: string;
  onClick?: () => void;
}

export const EventCard = ({
  imageUrl,
  title,
  date,
  location,
  price,
  timeLeft,
  onClick,
}: EventCardProps) => {
  return (
    <div onClick={onClick} className="w-full max-w-[288px] h-96 relative flex flex-col items-center group cursor-pointer mx-auto">
      <div className="w-full h-80 relative rounded-[20px] overflow-hidden">
        <Image
          src={imageUrl || "https://picsum.photos/200/300"}
          alt={title}
          width={100}
          height={100}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="absolute bottom-0 w-full px-2 flex flex-col justify-end">
        <div className="w-full bg-neutral-900 group-hover:bg-neutral-800 rounded-2xl outline-1 outline-offset-1 outline-neutral-800 flex flex-col overflow-hidden transition-colors duration-300 shadow-lg">
          {timeLeft && (
            <div className="w-full px-3 sm:px-4 py-2 bg-red-900 flex justify-between items-center">
              <div className="flex items-center gap-1.5 shrink-0">
                <StopwatchIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                <span className="text-white text-[11px] sm:text-xs font-normal font-['Inter']">
                  Time to end
                </span>
              </div>
              <span className="text-white text-[11px] sm:text-xs font-normal font-['Inter'] truncate ml-2">
                {timeLeft}
              </span>
            </div>
          )}

          <div className="w-full p-3 sm:p-4 flex flex-col gap-3 sm:gap-4">
            <h3 className="text-white text-lg sm:text-xl font-bold font-['Inter'] line-clamp-1">
              {title}
            </h3>

            <div className="w-full flex flex-row justify-between items-center gap-2">
              <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
                <CalendarIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-100 shrink-0" />
                <span className="text-neutral-100 text-xs sm:text-sm font-normal font-['Inter'] truncate">
                  {date}
                </span>
              </div>
              <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                <MapPointIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-100 shrink-0" />
                <span className="text-neutral-100 text-xs sm:text-sm font-normal font-['Inter'] truncate">
                  {location}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-primary-400 text-base sm:text-lg font-bold font-['Inter']">
                from
              </span>
              <span className="text-primary-400 text-base sm:text-lg font-bold font-['Inter']">
                ${price}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
