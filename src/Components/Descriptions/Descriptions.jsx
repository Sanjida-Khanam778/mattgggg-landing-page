import React from "react";
import still from "../../assets/images/Website/Still39.jpg";

export default function Descriptions() {
  return (
    <div id="specifications" className="relative">
      <img src={still} alt="" className="w-full" />

      <div className="absolute top-1/2 right-40 -translate-y-1/2 text-white">
        <h2 className="text-sm font-medium mb-2">SPECIFICATIONS*</h2>
        <p className="text-xs mb-6 opacity-90">
          *These specifications are for the next version CopterPack Gen4 and are
          subject to change.
        </p>

        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium mb-1">PROPULSION</h3>
            <p className="text-xs opacity-90">Turbojet and electric motors</p>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-1">MAXIMUM PAYLOAD</h3>
            <p className="text-xs opacity-90">120Kg</p>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-1">
              MAXIMUM OPERATING ALTITUDE
            </h3>
            <p className="text-xs opacity-90">10,000 ft / 3,048 m</p>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-1">MAXIMUM SPEED</h3>
            <p className="text-xs opacity-90">124mph / 200km/h</p>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-1">MAXIMUM RATE OF CLIMB</h3>
            <p className="text-xs opacity-90">8,000 fpm / 40.64 m/s</p>
          </div>
        </div>
      </div>
    </div>
  );
}
