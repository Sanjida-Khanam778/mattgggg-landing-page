import React from "react";
import banner from "../../assets/images/Website/banner.jpg";
import Gen3grey from "../../assets/images/Website/Gen3-grey.png";
import LearnMore from "../../assets/images/Website/LearnMore.png";

export default function Banner() {
  return (
    <div className="relative">
      <img src={banner} alt="" className="w-full" />
      <div className="absolute top-2/3 w-11/12 md:w-10/12 mx-auto -translate-y-1/2">
        <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-8 text-right text-white/50 md:text-primary">
          Introducing CopterPack
        </h1>
        <img className="ml-auto h-6 md:h-10 lg:h-12 md:mb-6" src={Gen3grey} alt="" />
        <img className="ml-auto h-10 md:h-16 cursor-pointer" src={LearnMore} alt="" />
      </div>
    </div>
  );
}
