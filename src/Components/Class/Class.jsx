import React from "react";
import CAD from "../../assets/images/Website/CAD-rear.png";
import Gen3grey from "../../assets/images/Website/Gen3-grey.png";
import joystick from "../../assets/images/Icons/Joystick.png";
import Honeycomb from "../../assets/images/Icons/Honeycomb.png";
import Hybrid from "../../assets/images/Icons/Hybrid.png";
import Fuel_Tank from "../../assets/images/Icons/Fuel_Tank.png";
export default function Class() {
  return (
    <div id="about" className="py-10 md:py-24 xl:py-40 w-10/12 xl:w-9/12 mx-auto">
      <div className="flex flex-col lg:flex-row gap-8 md:gap-16 text-light">
        <div>
          <img src={CAD} alt="" />
          <img src={Gen3grey} className="h-6 md:h-8 mx-auto mt-6" alt="" />
        </div>
        <div>
          <h1 className="font-semibold text-2xl md:text-4xl mb-4 md:mb-4 md:mt-4">
            A Class of Its Own
          </h1>
          <p className="text-sm md:text-base">
            The CopterPack Jetpack stands alone in the personal aviation market.
            Unlike traditional helicopters or cumbersome aircraft, it's a
            compact, wearable system that offers true vertical takeoff and
            landing (VTOL) capabilities. Spanning only 3.1m in wingspan, it fits
            like a backpack but turns your body into a highly manoeuvrable jet.
          </p>
        </div>
      </div>
      <div className="mt-10 md:mt-16 lg:mt-32 grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-16 text-light justify-between text-xs lg:text-sm">
        <div className="flex gap-4 items-center">
          <img className="h-9 lg:h-12" src={joystick} alt="" />
          <p>
            Seamless integration of autopilot assisted controls for effortless
            flying.
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <img className="h-9 lg:h-12" src={Honeycomb} alt="" />
          <p>Lightweight carbon fiber honeycomb airframe.</p>
        </div>
        <div className="flex gap-4 items-center">
          <img className="h-16 lg:h-18" src={Hybrid} alt="" />
          <p>Hybrid Jet and electric propulsion.</p>
        </div>
        <div className="flex gap-4 items-center">
          <img className="h-9 lg:h-12" src={Fuel_Tank} alt="" />
          <p>Pressurized fuel tanks with air traps for reliable fuel flow.</p>
        </div>
      </div>
    </div>
  );
}
