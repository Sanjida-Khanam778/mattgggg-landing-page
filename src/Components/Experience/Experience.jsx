import React from "react";
import JetPack from "../../assets/images/Icons/JetPack.png";
import Person from "../../assets/images/Icons/Person.png";
import Seatbelt from "../../assets/images/Icons/Seatbelt.png";
import headSet from "../../assets/images/Icons/headSet.png";
export default function Experience() {
  return (
    <div className="bg-[#E3E3E3]">
      <div className="text-[#202020] py-10 md:py-14 lg:py-24 xl:pt-32 xl:pb-44 w-10/12 mx-auto">
        <h1 className="text-2xl md:text-4xl font-bold text-center">
          The Ultimate Flight Experience
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12 mt-10 md:mt-16 lg:mt-28 md:mb-10">
          {/* Card 1 */}
          <div className="flex flex-col items-start">
            <div className="h-[56px] md:h-[68px] flex items-center">
              <img src={JetPack} className="h-12" alt="" />
            </div>
            <div className="space-y-2">
              <h1 className="text-lg md:text-xl font-bold">Body Integration</h1>
              <p className="text-sm md:text-base">
                The unique characteristic of CopterPack is that your body
                becomes part of the aircraft.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-start">
            <div className="h-[56px] md:h-[68px] flex items-center">
              <img src={Person} className="h-10" alt="" />
            </div>
            <div className="space-y-2">
              <h1 className="text-lg md:text-xl font-bold">Ergonomics</h1>
              <p className="text-sm md:text-base">
                The pilot’s weight is supported by an ergonomic leg and chest
                harness, leaving arms and hands completely free.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-start">
            <div className="h-[56px] md:h-[68px] flex items-center">
              <img src={Seatbelt} className="h-10" alt="" />
            </div>
            <div className="space-y-2">
              <h1 className="text-lg md:text-xl font-bold">Quick Release</h1>
              <p className="text-sm md:text-base">
                Adjustable harness straps ensure a custom fit for different body
                types and incorporates a quick release mechanism.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="flex flex-col items-start">
            <div className="h-[56px] md:h-[68px] flex items-center">
              <img src={headSet} className="h-12" alt="" />
            </div>
            <div className="space-y-2">
              <h1 className="text-lg md:text-xl font-bold">Communications</h1>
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
