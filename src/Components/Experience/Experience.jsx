import React from "react";
import JetPack from "../../assets/images/Icons/JetPack.png";
import Person from "../../assets/images/Icons/Person.png";
import Seatbelt from "../../assets/images/Icons/Seatbelt.png";
import headSet from "../../assets/images/Icons/headSet.png";
export default function Experience() {
  return (
    <div className="bg-[#E3E3E3]">
      <div className="text-[#202020] py-10 md:py-14 lg:py-24 w-10/12 mx-auto">
        <h1 className="text-2xl md:text-4xl font-bold text-center">
          The Ultimate Flight Experience
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12 mt-10 md:mt-16 lg:mt-28 md:mb-10">
          <div className="space-y-3">
            <img src={JetPack} className="w-[56px]" alt="" />
            <div className="space-y-3">
              <h1 className="text-lg md:text-xl">Body Integration</h1>
              <p className="text-sm md:text-base">
                The unique characteristic of CopterPack is that your body
                becomes part of the aircraft.
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <img src={Person} className="w-[26px]" alt="" />
            <div className="space-y-3">
              <h1 className="text-lg md:text-xl">Ergonomics</h1>
              <p className="text-sm md:text-base">
                The pilot’s weight is supported by an ergonomic leg and chest
                harness, leaving arms and hands completely free.
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <img src={Seatbelt} className="w-16" alt="" />
            <div className="space-y-3">
              <h1 className="text-lg md:text-xl">Quick Release</h1>
              <p className="text-sm md:text-base">
                Adjustable harness straps ensure a custom fit for different body
                types and incorporates a quick release mechanism.
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <img src={headSet} className="w-[68px]" alt="" />
            <div className="space-y-3">
              <h1 className="text-lg md:text-xl">Communications</h1>
              <p className="text-sm md:text-base">
                A noise-cancelling headset ensures easy radio communications
                with a PTT button integrated into the joystick.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
