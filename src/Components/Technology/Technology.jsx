import React from "react";
import tech from "../../assets/images/Website/tech.png"
export default function Technology() {
  return (
   <div className="bg-[#E3E3E3]">
     <div className="py-10 md:py-16 lg:py-28 flex flex-col md:flex-row gap-8 items-center w-10/12 md:w-1/2 mx-auto">
      <img src={tech} className="h-28 md:h-[175px]" alt="" />
      <div>
        <h1 className="text-xl md:text-2xl mb-5">Technology – Advanced Avionics</h1>
        <p className="text-sm md:text-base">
          The CopterPack features proprietary redundant IMU’s, intuitive
          controls and an electronic flight instrument system.
        </p>
      </div>
    </div>
   </div>
  );
}