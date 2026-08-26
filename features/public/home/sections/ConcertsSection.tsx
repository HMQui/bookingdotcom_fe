"use client";

import React, { useState } from "react";
import { Category } from "@/features/public/home/components/Category";
import { EventCard } from "@/components/ui/cards/EventCard";

interface ConcertSectionProps {
  categories: string[];
  events: Event[];
}

interface Event {
  id: number;
  imageUrl: string;
  title: string;
  date: string;
  location: string;
  price: number | string;
  timeLeft?: string;
}



export default function ConcertsSection({ categories, events }: ConcertSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const handleSeeAllClick = () => {
    console.log("See all clicked");
  };

  return (
    <section className="w-full min-h-screen bg-[#0a0a0a] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        {/* Category Header Section */}
        <div className="w-full">
          <Category
            title="Concerts"
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSeeAllClick={handleSeeAllClick}
          />
        </div>

        {/* Event Cards Grid Section */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
          {events.map((event) => (
            <EventCard
              key={event.id}
              imageUrl={event.imageUrl}
              title={event.title}
              date={event.date}
              location={event.location}
              price={event.price}
              timeLeft={event.timeLeft}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
