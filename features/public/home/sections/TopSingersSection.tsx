import React from "react";
import MarqueeRowSinger, {
  type Singer,
} from "@/components/ui/marquee_row/MarqueeRowSinger";

interface TopSingersSectionProps {
  singersRow1: Singer[];
  singersRow2: Singer[];
}

const TopSingersSection = ({
  singersRow1,
  singersRow2,
}: TopSingersSectionProps) => {
  return (
    <div className="w-full max-w-360 mx-auto flex flex-col justify-start items-center gap-8 overflow-hidden py-10">
      {/* Title */}
      <div className="w-full max-w-115.25 flex flex-col justify-start items-center gap-2 px-4">
        <h2 className="self-stretch text-center text-white text-3xl font-medium font-['Inter'] leading-8">
          Top singers
        </h2>
        <p className="self-stretch text-center">
          <span className="text-neutral-400 text-base font-normal font-['Inter']">
            Find the singers you&apos;re looking for quickly.
          </span>
          <span className="text-fuchsia-300 text-base font-normal font-['Inter'] cursor-pointer hover:underline ml-1">
            You can see more.
          </span>
        </p>
      </div>

      <div className="self-stretch h-44 relative flex flex-col gap-4.5 overflow-hidden">
        {/* Row 1 */}
        <div className="w-full overflow-hidden flex">
          <MarqueeRowSinger singers={singersRow1} />
        </div>

        {/* Row 2 */}
        <div className="w-full overflow-hidden flex">
          <MarqueeRowSinger singers={singersRow2} isOffset />
        </div>
      </div>
    </div>
  );
};

export default TopSingersSection;
