import React from "react";
import bgImage from "@/app/assets/images/group-people-near-stage-concert_250224-175-2.png";
import MusicNoteIcon from "@/components/icons/video_audio_sound/MusicNoteIcon";
import MasksIcon from "@/components/icons/essentials/MasksIcon";
import DumbbellLargeIcon from "@/components/icons/sports/DumbbellLargeIcon";
import FerrisWheelIcon from "@/components/icons/essentials/FerrisWheelIcon";
import Widget2Icon from "@/components/icons/setting_fine_tunning/Widget2Icon";
import MapPointIcon from "@/components/icons/map_location/MapPointIcon";
import CalendarIcon from "@/components/icons/time/CalendarIcon";
import MagniferIcon from "@/components/icons/search/MagniferIcon";
import Button from "@/components/ui/buttons/Button";

const CATEGORY_TABS = [
  { label: "Concerts", icon: MusicNoteIcon, path: "/concerts" },
  { label: "Shows", icon: MasksIcon, path: "/shows" },
  { label: "Sports", icon: DumbbellLargeIcon, path: "/sports" },
  { label: "Festivals", icon: FerrisWheelIcon, path: "/festivals" },
];

const FEATURES = ["Book Anytime", "Refundable Tickets", "Smart Deals"];

export default function SearchBarSection() {
  return (
    // Main hero section with background image
    <section
      className="relative w-full min-h-screen sm:min-h-150 flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-neutral-1000/60"></div>

      {/* Main content container */}
      <div className="relative z-10 w-full max-w-xs sm:max-w-sm md:max-w-2xl lg:max-w-254 flex flex-col justify-center items-center gap-8 sm:gap-12 px-4 sm:px-6 py-12 sm:py-16">
        {/* Hero heading section */}
        <div className="w-full flex flex-col justify-center items-center gap-6 sm:gap-8">
          {/* Main title */}
          <div className="w-full text-center">
            <span className="text-white text-3xl sm:text-5xl lg:text-7xl font-bold font-['Inter'] leading-tight">
              What{" "}
            </span>
            <span className="text-primary-400 text-3xl sm:text-5xl lg:text-7xl font-bold font-['Inter'] leading-tight">
              Concert
            </span>
            <span className="text-white text-3xl sm:text-5xl lg:text-7xl font-bold font-['Inter'] leading-tight">
              {" "}
              would you like to go to?
            </span>
          </div>
          {/* Subtitle */}
          <div className="w-full text-center text-white text-base sm:text-lg lg:text-xl font-normal font-['Inter']">
            More than 100 concerts in different countries are now available to
            you.
          </div>
        </div>

        {/* Search and features container */}
        <div className="w-full flex-col justify-start items-center gap-3 sm:gap-4 hidden lg:flex">
          {/* Glassmorphic search form box */}
          <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 py-4 sm:py-6 bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl outline-1 outline-offset-1 outline-neutral-800 flex flex-col justify-start items-center gap-3 sm:gap-4">
            {/* Category tabs section */}
            <div className="w-full pb-3 sm:pb-4 border-b border-neutral-800 flex justify-start sm:justify-between items-start overflow-x-auto gap-2 sm:gap-4">
              {CATEGORY_TABS.map((tab) => {
                const Icon = tab.icon;
                return (
                  <Button
                    key={tab.label}
                    variant="category"
                    fullWidth={false}
                    onClick={() => console.log(tab.path)}
                  >
                    <Icon className="w-5 h-5 text-white" />
                    <span>{tab.label}</span>
                  </Button>
                );
              })}
            </div>

            {/* Search input fields container */}
            <div className="w-full px-2 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-2xl flex flex-row justify-between items-center gap-2 sm:gap-3 md:gap-4">
              {/* Event type search field */}
              <SearchFieldButton
                icon={Widget2Icon}
                title="what"
                subtitle="Event Type"
                className="flex-1"
              />

              {/* Vertical divider between fields */}
              <div className="hidden md:block w-px h-10 md:h-12 bg-neutral-800 shrink-0"></div>

              {/* Location search field - hidden on mobile */}
              <SearchFieldButton
                icon={MapPointIcon}
                title="where"
                subtitle="Location"
                className="hidden md:flex flex-1 lg:pl-4"
              />

              {/* Vertical divider between fields */}
              <div className="hidden md:block w-px h-10 md:h-12 bg-neutral-800 shrink-0"></div>

              {/* Date search field - hidden on mobile */}
              <SearchFieldButton
                icon={CalendarIcon}
                title="when"
                subtitle="Date"
                className="hidden md:flex flex-1 lg:pl-4"
              />

              {/* Search submit button */}
              <button className="h-10 sm:h-12 w-auto px-4 sm:px-6 py-2 sm:py-3 bg-primary-500 hover:bg-primary-600 transition rounded-lg outline-1 outline-offset-1 outline-primary-500 flex justify-center items-center gap-2 shrink-0">
                <MagniferIcon className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>

          {/* Feature highlights section */}
          <div className="w-full flex flex-wrap justify-center sm:justify-center lg:justify-center items-center gap-4 sm:gap-6 lg:gap-8 mt-1 sm:mt-2">
            {FEATURES.map((feature, index) => (
              <FeatureItem key={index} text={feature} />
            ))}
          </div>
        </div>

        {/* Simplified search bar */}
        <div className="w-full max-w-2xl items-center gap-3 lg:hidden flex">
          <input
            type="text"
            placeholder="Search events, concerts, shows..."
            className="flex-1 px-6 py-3 bg-white/10 backdrop-blur-md rounded-lg text-white placeholder:text-neutral-400 outline-none focus:outline-1 focus:outline-primary-400 transition"
          />
          <button className="px-6 py-3 bg-primary-500 hover:bg-primary-600 transition rounded-lg flex justify-center items-center gap-2">
            <MagniferIcon className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </section>
  );
}

// Feature badge item component
const FeatureItem = ({ text }: { text: string }) => {
  return (
    // Feature badge with icon and label
    <div className="flex justify-center items-center gap-1.5 sm:gap-2">
      {/* Circular badge icon */}
      <div className="w-4 sm:w-5 h-4 sm:h-5 rounded-full border-2 border-neutral-400 flex items-center justify-center">
        <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 bg-neutral-400 rounded-full"></div>
      </div>
      {/* Feature text label */}
      <span className="text-neutral-400 text-xs sm:text-sm lg:text-base font-normal font-['Inter']">
        {text}
      </span>
    </div>
  );
};

// Search input field component with icon, placeholder and subtitle
const SearchFieldButton = ({
  icon: Icon,
  title,
  subtitle,
  className = "",
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  subtitle: string;
  className?: string;
}) => (
  // Reusable search field button with icon, title and subtitle
  <button
    className={`w-full md:min-w-50 flex justify-start items-center gap-2 sm:gap-3 text-left ${className}`}
  >
    {/* Field icon */}
    <Icon className="w-6 sm:w-8 h-6 sm:h-8 text-neutral-400 shrink-0" />
    {/* Field content container */}
    <div className="flex flex-col justify-center items-start w-full overflow-hidden">
      {/* Main input label */}
      <span className="w-full bg-transparent text-white text-base sm:text-lg md:text-xl font-normal font-['Inter'] truncate">
        {title}
      </span>
      {/* Subtitle describing field purpose */}
      <span className="text-neutral-400 text-xs sm:text-sm font-normal font-['Inter']">
        {subtitle}
      </span>
    </div>
  </button>
);
