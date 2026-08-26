import type { ReactNode } from "react";

interface EventHeroImageProps {
  title: string;
  primaryImage?: string;
  children?: ReactNode;
}

export const EventHeroImage = ({
  title,
  primaryImage,
  children,
}: EventHeroImageProps) => {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-black">
      <div className="relative h-105 w-full md:h-140">
        {primaryImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={primaryImage}
            alt={title}
            className="absolute left-0 top-0 h-full w-full object-cover"
          />
        )}

        <div className="absolute inset-0 z-10 bg-black/40 md:bg-linear-to-r md:from-black/10 md:via-black/70 md:to-black/95" />

        {children}
      </div>
    </div>
  );
};
