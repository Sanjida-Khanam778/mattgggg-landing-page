import React from "react";
import CAD from "../../assets/images/Website/CAD-front.png";
import Gen3grey from "../../assets/images/Website/Gen3-grey.png";

export default function Intro() {
  return (
    <div id="learnMore" className="bg-[#202020] pb-10 md:pb-24 w-10/12 mx-auto">
      <img src={CAD} className="mx-auto mt-10 lg:mt-24" alt="" />
      <div className="py-4 md:py-10">
        <img className="mx-auto h-6 md:h-12" src={Gen3grey} alt="" />
      </div>

      <div className="text-light mt-4">
        <p className="text-xl">Introduction</p>
        <h1 className="font-semibold text-2xl md:text-4xl mb-4 md:mb-16 mt-4">
          Introduction – Breaking Boundaries in Personal Aviation
        </h1>
        <p>
          At CopterPack we are pushing the limits of human mobility - CopterPack
          uses cutting-edge technology to redefine how you travel. We’re
          shattering boundaries with a bold vision to create the world’s safest,
          most exhilarating Jetpack while setting the benchmark for performance
          standards. <br /> This isn’t just travel - it’s the ultimate freedom
          of flight, engineered to transform how you explore the world with
          jaw-dropping agility and exhilaration. Prepare to soar like never
          before with CopterPack, where revolutionary innovation meets pure
          adrenaline.
        </p>
      </div>
    </div>
  );
}
