import CalendarIcon from "@/components/icons/time/CalendarIcon";
import MapPointIcon from "@/components/icons/map_location/MapPointIcon";
import TicketIcon from "@/components/icons/money/TicketIcon";
import ClockCircleIcon from "@/components/icons/time/ClockCircleIcon";
import type {
  EventDetailArtist,
  EventDetailCategory,
  EventDetailZone,
} from "@/app/api/event/event.types";

interface EventInfoCardProps {
  title: string;
  formattedDate: string;
  formattedTime: string;
  locationName: string;
  zones: EventDetailZone[];
  artists: EventDetailArtist[];
  categories: EventDetailCategory[];
  className?: string;
}

export const EventInfoCard = ({
  title,
  formattedDate,
  formattedTime,
  locationName,
  zones,
  artists,
  categories,
  className = "",
}: EventInfoCardProps) => {
  const lowestPrice =
    zones.length > 0 ? Math.min(...zones.map((z) => parseFloat(z.price))) : 0;

  const totalSeats = zones.reduce((sum, zone) => sum + zone.totalSeats, 0);

  const artistsText = artists.map((a) => a.name).join(", ");

  const parentCategory = categories.length > 0 ? categories[0].name : "";

  return (
    <div className={className}>
      <div className="mb-8 text-white text-4xl md:text-6xl font-bold font-['Inter'] uppercase tracking-widest">
        {title}
      </div>

      <div className="mb-10 grid grid-cols-2 gap-x-4 gap-y-4 md:gap-x-8">
        <div className="inline-flex items-center gap-2">
          <CalendarIcon className="h-5 w-5 shrink-0 text-zinc-300 md:h-6 md:w-6" />
          <div className="text-zinc-300 text-sm font-normal font-['Inter'] md:text-lg">
            {formattedDate}
          </div>
        </div>

        <div className="inline-flex items-center gap-2">
          <ClockCircleIcon className="h-5 w-5 shrink-0 text-zinc-300 md:h-6 md:w-6" />
          <div className="text-zinc-300 text-sm font-normal font-['Inter'] md:text-lg">
            {formattedTime}
          </div>
        </div>

        <div className="inline-flex items-start gap-2">
          <MapPointIcon className="h-5 w-5 shrink-0 text-zinc-300 md:h-6 md:w-6" />
          <div className="line-clamp-1 text-zinc-300 text-sm font-normal font-['Inter'] md:text-lg">
            {locationName}
          </div>
        </div>

        <div className="inline-flex items-center gap-2">
          <TicketIcon className="h-5 w-5 shrink-0 text-zinc-300 md:h-6 md:w-6" />
          <div className="line-clamp-1 text-zinc-300 text-sm font-normal font-['Inter'] md:text-lg">
            from {lowestPrice} $/Person
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <div className="flex w-1/3 flex-col gap-1">
          <div className="text-zinc-400 text-xs md:text-sm font-normal font-['Inter'] uppercase">
            ARTIST
          </div>
          <div className="line-clamp-1 text-white text-base md:text-lg font-bold font-['Inter']">
            {artistsText}
          </div>
        </div>

        <div className="h-10 w-px shrink-0 bg-zinc-700/50" />

        <div className="flex w-1/3 flex-col items-center gap-1 text-center">
          <div className="text-zinc-400 text-xs md:text-sm font-normal font-['Inter'] uppercase">
            TYPE
          </div>
          <div className="line-clamp-1 text-white text-base md:text-lg font-bold font-['Inter']">
            {parentCategory}
          </div>
        </div>

        <div className="h-10 w-px shrink-0 bg-zinc-700/50" />

        <div className="flex w-1/3 flex-col items-end gap-1 text-right">
          <div className="text-zinc-400 text-xs md:text-sm font-normal font-['Inter'] uppercase">
            SEAT
          </div>
          <div className="line-clamp-1 text-white text-base md:text-lg font-bold font-['Inter']">
            {totalSeats}
          </div>
        </div>
      </div>
    </div>
  );
};
