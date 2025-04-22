import React from "react";
import banner from "../../assets/banner-img-1.png";

const Banner = () => {
  return (
    <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-lg container mx-auto mt-6">
      <img
        src={banner}
        alt="Lawyer background"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0  bg-opacity-50 flex flex-col items-center justify-center text-center p-6">
        <h1 className="text-white text-2xl md:text-3xl font-bold leading-snug max-w-2xl">
          It avoids subjective claims or exaggeration that might raise red flags
          legally
        </h1>
        <p className="text-gray-200 mt-4 max-w-xl text-sm md:text-base">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience. Whether it’s a routine
          checkup or urgent consultation, book appointments in minutes and
          receive quality care you can trust.
        </p>
      </div>
    </div>
  );
};

export default Banner;
