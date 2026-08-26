"use client";

import React, { useState } from "react";
import type {
  EventDetailZone,
  EventLayoutData,
} from "@/app/api/event/event.types";
import AltArrowDownIcon from "@/components/icons/arrows/AltArrowDownIcon";
import AltArrowUpIcon from "@/components/icons/arrows/AltArrowUpIcon";

interface TicketZoneListProps {
  zones: EventDetailZone[];
  layoutData: EventLayoutData | null;
  selectedZone: string | null;
  hoveredZone: string | null;
  onZoneClick: (zoneName: string) => void;
  onZoneHover: (zoneName: string) => void;
  onZoneLeave: () => void;
}

export const TicketZoneList = ({
  zones,
  layoutData,
  selectedZone,
  hoveredZone,
  onZoneClick,
  onZoneHover,
  onZoneLeave,
}: TicketZoneListProps) => {
  // State to manage collapse/expand
  const [isOpen, setIsOpen] = useState(true);

  // Extract hex color from layout JSON
  const getZoneColor = (zoneName: string) => {
    const layoutZone = layoutData?.zones.find((z) => z.name === zoneName);
    return layoutZone?.color || "#454545";
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Header Card as Toggle Button */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="bg-neutral-900 border border-neutral-700 hover:bg-neutral-800 p-4 rounded-xl flex justify-between items-center cursor-pointer transition-colors"
      >
        <span className="text-white font-semibold text-lg">
          {zones.length} Listings
        </span>
        <div className="text-neutral-200">
          {isOpen ? <AltArrowUpIcon /> : <AltArrowDownIcon />}
        </div>
      </div>

      {/* Collapsible Content with CSS Grid Animation */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden flex flex-col gap-4 max-h-150 overflow-y-auto site-scroll pr-2">
          {zones.map((zone) => {
            const isSelected = selectedZone === zone.name;
            const isHovered = hoveredZone === zone.name;
            const zoneColor = getZoneColor(zone.name);
            const layoutInfo = layoutData?.zones.find(
              (z) => z.name === zone.name,
            );

            // Apply aura (box-shadow) and dynamic border color
            const customStyles = {
              borderColor: isSelected || isHovered ? zoneColor : "#363636",
              boxShadow: isSelected
                ? `0 0 16px 0 ${zoneColor}40, inset 0 0 8px 0 ${zoneColor}20`
                : isHovered
                  ? `0 0 8px 0 ${zoneColor}30`
                  : "none",
            };

            return (
              <div
                key={zone.id}
                onClick={() => onZoneClick(zone.name)}
                onMouseEnter={() => onZoneHover(zone.name)}
                onMouseLeave={onZoneLeave}
                style={customStyles}
                className={`p-4 rounded-xl flex flex-col gap-3 transition-all duration-300 cursor-pointer border ${
                  isSelected
                    ? "bg-neutral-800"
                    : "bg-neutral-900 hover:bg-neutral-800"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-1">
                    <span className="text-white font-semibold text-lg">
                      {zone.name}
                    </span>
                    <span className="text-neutral-200 text-sm flex items-center gap-2">
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M4 18v3h3v-3h10v3h3v-6H4v3zm15-8h3v3h-3v-3zM2 10h3v3H2v-3zm15 3H7V5c0-1.1.9-2 2-2h6c1.1 0 2 .9 2 2v8z" />
                      </svg>
                      {zone.availableSeats} / {zone.totalSeats} tickets
                    </span>

                    {layoutInfo?.type && (
                      <div className="mt-2 flex gap-2">
                        <span
                          className="px-2 py-1 text-xs rounded-md border uppercase font-medium"
                          style={{
                            color: zoneColor,
                            borderColor: `${zoneColor}50`,
                            backgroundColor: `${zoneColor}10`,
                          }}
                        >
                          {layoutInfo.type}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-end flex-col">
                    <span className="text-primary-400 font-bold text-xl">
                      ${zone.price}
                    </span>
                    <span className="text-neutral-200 text-xs">/per</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
