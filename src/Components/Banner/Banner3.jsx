import React from "react";
import banner3 from "../../assets/images/Website/banner3.jpg";
import Gen3white from "../../assets/images/Website/Gen3-white.png";
import WatchVideo from "../../assets/images/Website/WatchVideo.png";

export default function Banner3() {
  return (
    <div id="video" className="relative">
      <img src={banner3} alt="" className="w-full" />
      <div className="absolute top-1/2 w-11/12 md:w-10/12 mx-auto -translate-y-1/2">
        <h1 className="text-xl md:text-2xl font-bold mb-2 md:mb-8 text-right text-white/70 md:text-primary">
          Introducing CopterPack
        </h1>
        <img className="ml-auto h-5 md:h-12 mb-2 md:mb-6" src={Gen3white} alt="" />
        <a
          href="https://www.youtube.com/@CopterPack"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            className="ml-auto h-10 md:h-20 cursor-pointer"
            src={WatchVideo}
            alt=""
          />
        </a>
      </div>
    </div>
  );
}
