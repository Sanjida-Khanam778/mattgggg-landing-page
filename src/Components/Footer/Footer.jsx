import React from "react";
import youtube from "../../assets/images/Website/youtube.png";
import LinkedIn from "../../assets/images/Website/LinkedIn.png";
import X from "../../assets/images/Website/X.png";
import Email from "../../assets/images/Website/Email.png";
export default function Footer() {
  return (
    <div id="contact" className="text-light w-10/12 mx-auto text-sm md:text-base">
      <div className="py-28 space-y-6">
        <img className="h-8" src={youtube} alt="" />
        <p>www.youtube.com/@CopterPack</p>
        <img className="h-7" src={LinkedIn} alt="" />
        <p>www.linkedin.com/company/copterpack</p>
        <img className="h-7" src={X} alt="" />
        <p>x.com/CopterPack</p>
        <p>
          Follow us on Youtube, LinkedIn and X for updates. The Future is Now.
        </p>
        <p>
          CopterPack Solana wallet: <br />{" "}
          4HbuiYDzRRJMFrX1ftqhxUNSs5uLk2B6z3zGjtmPjE7f
        </p>
        <p>
          Due to a very high volume of emails, we may not be able to respond to
          every message.
        </p>
        <img className="h-8" src={Email} alt="" />
      </div>
      <div className="py-3 text-center">© CopterPack 2025 </div>
    </div>
  );
}
