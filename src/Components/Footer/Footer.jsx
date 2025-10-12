import youtube from "../../assets/images/Website/youtube.png";
import LinkedIn from "../../assets/images/Website/LinkedIn.png";
import X from "../../assets/images/Website/X.png";
import Email from "../../assets/images/Website/Email.png";
export default function Footer() {
  return (
    <div
      id="contact"
      className="text-light w-10/12 mx-auto text-sm md:text-base"
    >
      <div className="py-10 md:py-16 lg:py-28 space-y-6">
        <a
          href="https://www.youtube.com/@CopterPack"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img className="h-8" src={youtube} alt="" />
        </a>
        <a
          href="https://www.youtube.com/@CopterPack"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="mb-4">www.youtube.com/@CopterPack</p>
        </a>
        <a
          href="https://www.linkedin.com/company/copterpack"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img className="h-7" src={LinkedIn} alt="" />
        </a>
        <a
          href="https://www.linkedin.com/company/copterpack"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="mb-4">www.linkedin.com/company/copterpack</p>
        </a>
        <a
          href="https://www.x.com/CopterPack"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img className="h-7" src={X} alt="" />
        </a>
        <a
          href="https://www.x.com/CopterPack"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p>x.com/CopterPack</p>
        </a>

        <p>
          Follow us on Youtube, LinkedIn and X for updates. The Future is Now.
        </p>
        <p>
          CopterPack Solana wallet: <br />
         <span className="text-xs sm:text-sm lg:text-base"> 4HbuiYDzRRJMFrX1ftqhxUNSs5uLk2B6z3zGjtmPjE7f</span>
        </p>
        <p className="pt-6">
          Due to a very high volume of emails, we may not be able to respond to
          every message.
        </p>
        <img className="h-8 lg:h-10 xl:h-12" src={Email} alt="" />
      </div>
      <div className="py-5 text-center">© CopterPack 2025 </div>
    </div>
  );
}
