"use client";

import SearchBar from "@/features/public/home/sections/SearchBarSection";
import ConcertsSection from "@/features/public/home/sections/ConcertsSection";
import ShowsSection from "@/features/public/home/sections/ShowsSection";
import SportsSection from "@/features/public/home/sections/SportsSection";
import FestivalsSection from "@/features/public/home/sections/FestivalsSection";
import TopSingersSection from "@/features/public/home/sections/TopSingersSection";
import FeaturesSection from "@/features/public/home/sections/FeaturesSection";

export default function HomePage() {
  return (
    <main className="w-full min-h-screen flex flex-col bg-neutral-1000">
      {/* Component SearchBar */}
      <SearchBar />

      {/* Component ConcertSection */}
      <ConcertsSection categories={MOCK_CATEGORIES} events={MOCK_EVENTS} />

      {/* Component ShowsSection */}
      <ShowsSection categories={MOCK_CATEGORIES} events={MOCK_EVENTS} />

      {/* Component TopSingersSection */}
      <TopSingersSection singersRow1={singersRow1} singersRow2={singersRow2} />

      {/* Component SportsSection */}
      <SportsSection categories={MOCK_CATEGORIES} events={MOCK_EVENTS} />

      {/* Component FestivalsSection */}
      <FestivalsSection categories={MOCK_CATEGORIES} events={MOCK_EVENTS} />

      {/* Component FeaturesSection */}
      <FeaturesSection />
    </main>
  );
}

const MOCK_CATEGORIES = [
  "All",
  "Pop",
  "Rock",
  "Jazz & Blues",
  "Hip-Hop & Rap",
  "Alternative",
  "Classical",
  "Opera",
  "Country",
];

const MOCK_EVENTS = [
  {
    id: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1493225457224-ada6e254b655?q=80&w=400&auto=format&fit=crop",
    title: "Nora Bayes",
    date: "May 6, 2025",
    location: "Hagen",
    price: "779.58",
    timeLeft: "08:34:15",
  },
  {
    id: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=400&auto=format&fit=crop",
    title: "Tony Bennett",
    date: "Aug 2, 2025",
    location: "Salem (OR)",
    price: "589.99",
  },
  {
    id: 3,
    imageUrl:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=400&auto=format&fit=crop",
    title: "Joan Baez",
    date: "Dec 29, 2025",
    location: "Naltchik",
    price: "406.27",
  },
  {
    id: 4,
    imageUrl:
      "https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?q=80&w=400&auto=format&fit=crop",
    title: "Devendra Banhart",
    date: "Feb 9, 2025",
    location: "Sterlitamak",
    price: "275.43",
  },
];

const singersRow1 = [
  {
    id: 1,
    name: "Beyonce",
    subtitle: "15 April, London",
    imageUrl:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Adele",
    subtitle: "5 May, New York",
    imageUrl:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Drake",
    subtitle: "20 June, Toronto",
    imageUrl:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Taylor Swift",
    subtitle: "10 July, Nashville",
    imageUrl:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Ed Sheeran",
    subtitle: "25 August, Los Angeles",
    imageUrl:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Billie Eilish",
    subtitle: "30 September, Chicago",
    imageUrl:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=400&auto=format&fit=crop",
  },
];

const singersRow2 = [
  {
    id: 7,
    name: "Drake",
    subtitle: "30 June, Toronto",
    imageUrl:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 8,
    name: "Taylor Swift",
    subtitle: "13 July, Nashville",
    imageUrl:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 9,
    name: "Ed Sheeran",
    subtitle: "25 August, Dublin",
    imageUrl:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 10,
    name: "Billie Eilish",
    subtitle: "10 September, Los Angeles",
    imageUrl:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 11,
    name: "The Weeknd",
    subtitle: "20 October, Las Vegas",
    imageUrl:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 12,
    name: "Beyonce",
    subtitle: "15 April, London",
    imageUrl:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=400&auto=format&fit=crop",
  },
];
