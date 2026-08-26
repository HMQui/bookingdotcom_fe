"use client";

import { eventApi } from "@/app/api/event/event.api";
import type { GetEventDetailResponse } from "@/app/api/event/event.types";
import { ApiErrorState } from "@/components/common/ApiErrorState";
import { ApiLoadingState } from "@/components/common/ApiLoadingState";
import { GeneralInfoSection } from "@/features/public/eventDetail/sections/GeneralInfoSection";
import { TicketBookingSection } from "@/features/public/eventDetail/sections/TicketBookingSection";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function EventDetailPage() {
  const { id } = useParams();
  const eventId = Array.isArray(id) ? id[0] : id;
  const [eventDetail, setEventDetail] = useState<GetEventDetailResponse | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!eventId) {
      return;
    }

    const fetchEventDetail = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await eventApi.getEventDetail(eventId);
        setEventDetail(response);
      } catch {
        setError("We could not load this event. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchEventDetail();
  }, [eventId]);

  if (!eventId) {
    return (
      <ApiErrorState message="This event link is invalid. Please try again later." />
    );
  }

  if (loading) {
    return <ApiLoadingState message="Loading event details..." />;
  }

  if (error) {
    return <ApiErrorState message={error} />;
  }

  if (!eventDetail) {
    return (
      <ApiErrorState message="We could not load this event. Please try again later." />
    );
  }

  return (
    <div className="flex flex-col gap-12 pb-16 bg-neutral-1000 min-h-screen">
      <GeneralInfoSection data={eventDetail} />

      <TicketBookingSection data={eventDetail.data} />
    </div>
  );
}
