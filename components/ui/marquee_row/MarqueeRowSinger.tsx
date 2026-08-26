import React from "react";
import SingerCard from "@/components/ui/cards/SingerCard";

export interface Singer {
  id: number;
  name: string;
  subtitle: string;
  imageUrl: string;
}

interface MarqueeRowSingerProps {
  singers: Singer[];
  isOffset?: boolean;
}

const MarqueeRowSinger = ({
  singers,
  isOffset = false,
}: MarqueeRowSingerProps) => {
  return (
    <div
      className={`flex w-max gap-4 animate-marquee ${isOffset ? "ml-25" : ""}`}
    >
      {singers.map((singer) => (
        <SingerCard
          key={`original-${singer.id}`}
          name={singer.name}
          subtitle={singer.subtitle}
          imageUrl={singer.imageUrl}
          onClick={() => console.log(`Clicked ${singer.name}`)}
        />
      ))}

      {singers.map((singer) => (
        <SingerCard
          key={`clone-${singer.id}`}
          name={singer.name}
          subtitle={singer.subtitle}
          imageUrl={singer.imageUrl}
          onClick={() => console.log(`Clicked ${singer.name}`)}
        />
      ))}
    </div>
  );
};

export default MarqueeRowSinger;
