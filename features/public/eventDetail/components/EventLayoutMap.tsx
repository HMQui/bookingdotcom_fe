"use client";

import React from "react";
import type { EventLayoutData } from "@/app/api/event/event.types";

interface EventLayoutMapProps {
  layoutData: EventLayoutData;
  selectedZone: string | null;
  hoveredZone: string | null;
  onZoneClick: (zoneName: string) => void;
  onZoneHover: (zoneName: string) => void;
  onZoneLeave: () => void;
}

export const EventLayoutMap = ({
  layoutData,
  selectedZone,
  hoveredZone,
  onZoneClick,
  onZoneHover,
  onZoneLeave,
}: EventLayoutMapProps) => {
  // Determine SVG path styles based on active/hover state
  const getZoneStyle = (zoneName: string, zoneColor: string) => {
    if (selectedZone === zoneName) {
      return { fill: zoneColor, opacity: 1, stroke: "#ffffff", strokeWidth: 4 };
    }
    if (hoveredZone === zoneName) {
      return {
        fill: zoneColor,
        opacity: 0.6,
        stroke: "transparent",
        strokeWidth: 0,
      };
    }
    // Default grey for unselected/unhovered zones
    return {
      fill: "#454545",
      opacity: 1,
      stroke: "transparent",
      strokeWidth: 0,
    };
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <svg
        viewBox={`0 0 ${layoutData.canvasWidth} ${layoutData.canvasHeight}`}
        className="w-full h-auto max-h-150"
        preserveAspectRatio="xMidYMid meet"
      >
        {layoutData.zones.map((zone) => {
          const style = getZoneStyle(zone.name, zone.color);

          return (
            <path
              key={zone.name}
              d={zone.svgPath}
              fill={style.fill}
              stroke={style.stroke}
              strokeWidth={style.strokeWidth}
              opacity={style.opacity}
              className="cursor-pointer transition-all duration-200"
              onClick={() => onZoneClick(zone.name)}
              onMouseEnter={() => onZoneHover(zone.name)}
              onMouseLeave={onZoneLeave}
            />
          );
        })}
      </svg>
    </div>
  );
};
