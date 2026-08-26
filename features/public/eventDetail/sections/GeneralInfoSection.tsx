import type { GetEventDetailResponse } from "@/app/api/event/event.types";
import { EventHeroImage } from "@/features/public/eventDetail/components/EventHeroImage";
import { EventInfoCard } from "@/features/public/eventDetail/components/EventInfoCard";

interface GeneralInfoSectionProps {
  data: GetEventDetailResponse;
}

export const GeneralInfoSection = ({ data }: GeneralInfoSectionProps) => {
  const { event, location, images, artists, categories, zones } = data.data;
  const primaryImage = images.find((img) => img.isPrimary)?.url;

  const eventDate = new Date(event.eventStartTime);
  const formattedDate = eventDate
    .toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    })
    .replace(", ", " - ");

  const formattedTime = eventDate.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return (
    <div className="w-full">
      <EventHeroImage title={event.title} primaryImage={primaryImage}>
        <div className="absolute inset-0 z-20 hidden w-full max-w-7xl mx-auto items-center justify-end px-10 md:flex">
          <EventInfoCard
            title={event.title}
            formattedDate={formattedDate}
            formattedTime={formattedTime}
            locationName={location.name}
            zones={zones}
            artists={artists}
            categories={categories}
            className="w-full max-w-xl"
          />
        </div>
      </EventHeroImage>

      <div className="mt-4 md:hidden">
        <EventInfoCard
          title={event.title}
          formattedDate={formattedDate}
          formattedTime={formattedTime}
          locationName={location.name}
          zones={zones}
          artists={artists}
          categories={categories}
          className="w-full p-5"
        />
      </div>
    </div>
  );
};
