"use client";

import Image from "next/image";
import RefundableIcon from "@/app/assets/images/return-on-investment_5950014.png";
import SmartDealsIcon from "@/app/assets/images/badge_9886290_1.png";
import BookAnytimeIcon from "@/app/assets/images/service-24-hour_17845784_1.png";

const FeaturesSection = () => {
  return (
    <section className="w-full max-w-310 mx-auto p-4 md:p-6 lg:p-8 font-['Inter']">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="w-full relative bg-neutral-900 rounded-2xl overflow-hidden flex flex-col sm:flex-row items-center p-6 md:p-10 min-h-60">
            {/* Background Effects */}
            <div className="absolute inset-0 linear-to-r from-neutral-900/50 via-neutral-1000/10 to-neutral-900/50 z-0" />
            <div className="absolute -left-10 top-0 w-60 h-60 bg-primary-900/30 rounded-full blur-[100px] z-0" />

            {/* Icon / Image */}
            <div className="relative z-10 w-32 h-32 md:w-40 md:h-36 linear-to-b from-primary-400 to-neutral-500 rounded-xl flex justify-center items-center shrink-0 mb-6 sm:mb-0 sm:mr-10">
              <Image
                src={RefundableIcon}
                alt="Refundable"
                className="w-24 h-24 object-contain drop-shadow-md"
                width={70}
                height={70}
              />
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col justify-center items-center sm:items-start text-center sm:text-left gap-2">
              <h3 className="text-white text-2xl md:text-3xl font-bold">
                Refundable Tickets
              </h3>
              <p className="text-neutral-400 text-sm md:text-base font-normal">
                You can pay a ticket in 2 portions throughout a fixed period of
                time. Start invoicing for free.
              </p>
            </div>
          </div>

          <div className="w-full relative bg-neutral-900 rounded-2xl overflow-hidden flex flex-col sm:flex-row items-center p-6 md:p-10 min-h-60">
            {/* Background Effects */}
            <div className="absolute inset-0 linear-to-r from-neutral-900/80 via-neutral-1000/20 to-neutral-900/80 z-0" />
            <div className="absolute left-1/4 top-0 w-60 h-60 bg-primary-900/30 rounded-full blur-[100px] z-0" />

            {/* Icon / Image */}
            <div className="relative z-10 w-32 h-32 md:w-40 md:h-40 linear-to-b from-primary-400 to-neutral-500 rounded-xl flex justify-center items-center shrink-0 mb-6 sm:mb-0 sm:mr-10">
              <Image
                src={SmartDealsIcon}
                alt="Smart Deals"
                className="w-24 h-24 object-contain drop-shadow-md"
                width={70}
                height={70}
              />
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col justify-center items-center sm:items-start text-center sm:text-left gap-2">
              <h3 className="text-white text-2xl md:text-3xl font-bold">
                Smart Deals
              </h3>
              <p className="text-neutral-400 text-sm md:text-base font-normal">
                You can pay a ticket in 2 portions throughout a fixed period of
                time. Start invoicing for free.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 w-full relative bg-neutral-900 rounded-2xl overflow-hidden flex flex-col items-center justify-center p-8 min-h-100 lg:min-h-124">
          <div className="absolute inset-0 linear-to-b from-neutral-900/60 via-neutral-1000/40 to-neutral-900/60 z-0" />
          <div className="absolute bottom-0 w-[120%] h-64 bg-primary-900/30 rounded-full blur-[100px] z-0" />

          <div
            className="absolute inset-0 z-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, black 2px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* Content Wrapper */}
          <div className="relative z-10 flex flex-col items-center text-center w-full h-full justify-center mt-8">
            <div className="w-40 h-40 md:w-60 md:h-60 linear-to-b from-primary-400 to-neutral-500 rounded-2xl flex justify-center items-center mb-8">
              <Image
                src={BookAnytimeIcon}
                alt="Book Anytime"
                className="w-20 h-20 md:w-28 md:h-28 object-contain drop-shadow-lg"
                width={112}
                height={112}
              />
            </div>

            <div className="flex flex-col items-center gap-4 w-full px-4">
              <h3 className="text-white text-3xl font-bold">Book Anytime!</h3>
              <p className="text-neutral-400 text-sm md:text-base font-normal max-w-70">
                You can pay a ticket in 2 portions throughout a fixed period of
                time. Start invoicing for free.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
