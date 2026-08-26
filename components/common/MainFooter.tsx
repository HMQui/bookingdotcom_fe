import React from "react";
import FacebookIcon from "@/components/icons/social_media/FacebookIcon";
import InstagramIcon from "@/components/icons/social_media/InstagramIcon";
import YoutubeIcon from "@/components/icons/social_media/YoutubeIcon";

export default function MainFooter() {
  return (
    <footer className="w-full min-h-96 bg-neutral-1000 relative overflow-hidden flex flex-col items-center pt-10 pb-8">
      <div className="w-full max-w-7xl mx-auto px-4 flex flex-col items-center gap-10 grow">
        {/* Navigation & Branding Container */}
        <div className="w-full max-w-md flex flex-col justify-start items-center gap-10">
          {/* Brand Logo */}
          <div className="inline-flex justify-start items-center gap-2">
            <div className="text-primary-400 text-4xl font-normal font-['Lobster'] tracking-wide">
              BookingDotCom
            </div>
          </div>

          {/* Links */}
          <nav className="self-stretch flex justify-center items-center gap-6 sm:gap-10 flex-wrap">
            <a
              href="#"
              className="text-white text-base font-normal font-['Inter'] hover:text-primary-300 transition-colors"
            >
              Home
            </a>
            <a
              href="#"
              className="text-white text-base font-normal font-['Inter'] hover:text-primary-300 transition-colors"
            >
              Contact us
            </a>
            <a
              href="#"
              className="text-white text-base font-normal font-['Inter'] hover:text-primary-300 transition-colors"
            >
              About us
            </a>
            <a
              href="#"
              className="text-white text-base font-normal font-['Inter'] hover:text-primary-300 transition-colors"
            >
              Privacy Policy
            </a>
          </nav>

          {/* Social Icons */}
          <div className="inline-flex justify-start items-center gap-6 sm:gap-8">
            <a
              href="#"
              className="group flex items-center justify-center w-10 h-10 rounded-md transition-transform hover:scale-105"
              aria-label="Facebook"
            >
              <FacebookIcon className="w-10 h-10 text-white group-hover:text-primary-300 transition-colors" />
            </a>
            <a
              href="#"
              className="group flex items-center justify-center w-10 h-10 rounded-md transition-transform hover:scale-105"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-10 h-10 text-white group-hover:text-primary-300 transition-colors" />
            </a>
            <a
              href="#"
              className="group flex items-center justify-center w-10 h-10 rounded-md transition-transform hover:scale-105"
              aria-label="YouTube"
            >
              <YoutubeIcon className="w-10 h-10 text-white group-hover:text-primary-300 transition-colors" />
            </a>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="w-full flex flex-col justify-end items-center gap-8 mt-auto pt-8">
          <div className="w-full max-w-6xl border-t border-white/20"></div>
          <div className="inline-flex justify-start items-center gap-2">
            <span className="text-white text-sm font-normal font-['Inter'] leading-4">
              Copyright © {new Date().getFullYear()}
            </span>
            <span className="text-white text-sm font-normal font-['Inter'] leading-4">
              BookingDotCom
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
