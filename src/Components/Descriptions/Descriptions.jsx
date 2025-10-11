import React from "react";
import still from "../../assets/images/Website/Still39.jpg";

export default function Descriptions() {
  return (
    <div id="specifications" className="relative">
      <img src={still} alt="" className="w-full h-60 md:h-96 lg:h-auto" />

      <div className="absolute top-1/2 right-4 sm:right-8 md:right-16 lg:right-40 -translate-y-1/2 text-white max-w-[45%] sm:max-w-md">
        <h2 className="text-[10px] sm:text-xs md:text-sm lg:text-base font-medium mb-1 sm:mb-2">
          SPECIFICATIONS*
        </h2>
        <p className="text-[8px] sm:text-[10px] md:text-xs lg:text-sm mb-2 sm:mb-3 md:mb-6 opacity-90">
          *These specifications are for the next version CopterPack Gen4 and are
          subject to change.
        </p>

        <div className="space-y-1 sm:space-y-2 md:space-y-4">
          <div>
            <h3 className="text-[9px] sm:text-xs md:text-sm lg:text-base font-medium mb-0.5 sm:mb-1">
              PROPULSION
            </h3>
            <p className="text-[8px] sm:text-[10px] md:text-xs lg:text-base  opacity-90">
              Turbojet and electric motors
            </p>
          </div>

          <div>
            <h3 className="text-[9px] sm:text-xs md:text-sm lg:text-base font-medium mb-0.5 sm:mb-1">
              MAXIMUM PAYLOAD
            </h3>
            <p className="text-[8px] sm:text-[10px] md:text-xs lg:text-base  opacity-90">120Kg</p>
          </div>

          <div>
            <h3 className="text-[9px] sm:text-xs md:text-sm lg:text-base font-medium mb-0.5 sm:mb-1">
              MAXIMUM OPERATING ALTITUDE
            </h3>
            <p className="text-[8px] sm:text-[10px] md:text-xs lg:text-base  opacity-90">
              10,000 ft / 3,048 m
            </p>
          </div>

          <div>
            <h3 className="text-[9px] sm:text-xs md:text-sm lg:text-base font-medium mb-0.5 sm:mb-1">
              MAXIMUM SPEED
            </h3>
            <p className="text-[8px] sm:text-[10px] md:text-xs lg:text-base  opacity-90">
              124mph / 200km/h
            </p>
          </div>

          <div>
            <h3 className="text-[9px] sm:text-xs md:text-sm lg:text-base font-medium mb-0.5 sm:mb-1">
              MAXIMUM RATE OF CLIMB
            </h3>
            <p className="text-[8px] sm:text-[10px] md:text-xs lg:text-base  opacity-90">
              8,000 fpm / 40.64 m/s
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}