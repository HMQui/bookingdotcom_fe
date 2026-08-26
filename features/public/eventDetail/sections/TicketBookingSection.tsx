"use client";

import React, { useEffect, useState } from "react";
import type {
  EventDetailData,
  EventLayoutData,
} from "@/app/api/event/event.types";
import { layoutApi } from "@/app/api/layout/layout.api";
import { EventLayoutMap } from "../components/EventLayoutMap";
import { TicketZoneList } from "../components/TicketZoneList";
import { BookingButton, BookingStatus } from "../components/BookingButton";
import { CountdownTimer } from "@/components/ui/countdowns/CountdownTimer";

interface TicketBookingSectionProps {
  data: EventDetailData;
}

export const TicketBookingSection = ({ data }: TicketBookingSectionProps) => {
  const { event, zones } = data;

  // State management for map interactions
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  const [layoutData, setLayoutData] = useState<EventLayoutData | null>(null);

  // State management for booking timeframe
  const [bookingStatus, setBookingStatus] = useState<BookingStatus>("WAITING");

  // Fetch layout JSON data
  useEffect(() => {
    if (event.layoutFilePath) {
      layoutApi
        .getEventLayout(event.layoutFilePath)
        .then((res) => setLayoutData(res))
        .catch((err) => console.error("Failed to load map layout", err));
    }
  }, [event.layoutFilePath]);

  // Determine and update sale status in real-time
  useEffect(() => {
    const calculateStatus = () => {
      const now = new Date().getTime();
      const start = new Date(event.saleStartTime).getTime();
      const end = new Date(event.saleEndTime).getTime();

      if (now > end) {
        setBookingStatus("ENDED");
      } else if (now >= start) {
        setBookingStatus("ON_SALE");
      } else {
        setBookingStatus("WAITING");
      }
    };

    calculateStatus();
    const timer = setInterval(calculateStatus, 1000);

    return () => clearInterval(timer);
  }, [event.saleStartTime, event.saleEndTime]);

  // Interaction handlers
  const handleZoneClick = (zoneName: string) => {
    setSelectedZone((prev) => (prev === zoneName ? null : zoneName));
  };

  const handleZoneHover = (zoneName: string) => {
    setHoveredZone(zoneName);
  };

  const handleZoneLeave = () => {
    setHoveredZone(null);
  };

  const handleBookingClick = () => {
    if (bookingStatus === "ON_SALE") {
      // Proceed to checkout or booking modal logic
      console.log(`Booking initiated for zone: ${selectedZone || "Any"}`);
    } else if (bookingStatus === "WAITING") {
      // Scroll to layout or focus on map (View details logic)
      console.log("View layout details requested");
    }
  };

  // Dynamic caption based on status
  const renderStatusCaption = () => {
    if (bookingStatus === "ENDED") {
      return "The ticket sale for this event has concluded.";
    }
    if (bookingStatus === "ON_SALE") {
      return "Tickets are selling fast. Select a zone and secure your spot now!";
    }
    return "Tickets are not on sale yet. You can explore the seating layout and zone pricing in the meantime.";
  };

  return (
    <section className="w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8 bg-neutral-1000 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Layout Map */}
        <div className="lg:col-span-7 rounded-2xl flex flex-col p-4">
          <h2 className="text-xl font-bold text-neutral-200 mb-4">
            Seating Layout
          </h2>
          {layoutData ? (
            <EventLayoutMap
              layoutData={layoutData}
              selectedZone={selectedZone}
              hoveredZone={hoveredZone}
              onZoneClick={handleZoneClick}
              onZoneHover={handleZoneHover}
              onZoneLeave={handleZoneLeave}
            />
          ) : (
            <div className="flex-1 flex items-center justify-center min-h-100">
              <span className="text-neutral-400">Loading map layout...</span>
            </div>
          )}
        </div>

        {/* Right Side: Ticket List & Checkout Action */}
        <div className="lg:col-span-5 flex flex-col gap-6">
            <h2 className="text-xl font-bold text-neutral-200 mb-4">
              Ticket Options
            </h2>
          <TicketZoneList
            zones={zones}
            layoutData={layoutData}
            selectedZone={selectedZone}
            hoveredZone={hoveredZone}
            onZoneClick={handleZoneClick}
            onZoneHover={handleZoneHover}
            onZoneLeave={handleZoneLeave}
          />

          {/* Booking Action Box */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex flex-col items-center gap-4">
            {/* Show countdown timer if waiting for sale */}
            {bookingStatus === "WAITING" && (
              <div className="flex flex-col items-center gap-1 mb-2">
                <span className="text-neutral-200 text-sm font-medium uppercase tracking-wider">
                  Sale starts in
                </span>
                <CountdownTimer
                  targetTime={event.saleStartTime}
                  className="text-primary-400 text-xl font-bold"
                />
              </div>
            )}

            <BookingButton
              status={bookingStatus}
              onClick={handleBookingClick}
            />

            <p className="text-neutral-400 text-sm text-center px-4 leading-relaxed">
              {renderStatusCaption()}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
