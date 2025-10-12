import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../../assets/images/Website/logo.png";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "ABOUT", href: "#about" },
    { name: "SPECIFICATIONS", href: "#specifications" },
    { name: "VIDEO", href: "#video" },
    { name: "CONTACT", href: "#contact" },
  ];

  return ( 
    <nav className="bg-[#202020] border-b border-[#141414] text-[#8F8F8F] font-bold">
      <div className="w-10/12 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[70px]">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img src={logo} className="h-10 sm:h-12 lg:h-16" alt="" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="flex items-center space-x-2 px-6 py-1.5 rounded-full bg-[#141414]">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    // Prevent default jump and perform smooth, slightly slower scroll
                    const targetId =
                      item.href && item.href.startsWith("#")
                        ? item.href.slice(1)
                        : null;
                    if (targetId) {
                      e.preventDefault();
                      setIsOpen(false);
                      const el = document.getElementById(targetId);
                      if (el) {
                        // Use native smooth scroll if available
                        try {
                          const yOffset = -56; // adjust if you have a fixed header (pixels)
                          const y =
                            el.getBoundingClientRect().top +
                            window.pageYOffset +
                            yOffset;
                          window.scrollTo({ top: y, behavior: "smooth" });
                        } catch (err) {
                          // Fallback: instant scroll if something goes wrong
                          el.scrollIntoView(true);
                        }
                      }
                    }
                  }}
                  className="px-6 py-2 text-sm hover:rounded-full hover:bg-[#252525] transition-colors duration-200"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="bg-[#141414] p-2 rounded text-white hover:bg-[#252525] transition-colors duration-200"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden border-t border-[#141414]">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  const targetId =
                    item.href && item.href.startsWith("#")
                      ? item.href.slice(1)
                      : null;
                  if (targetId) {
                    e.preventDefault();
                    setIsOpen(false);
                    const el = document.getElementById(targetId);
                    if (el) {
                      const yOffset = -56;
                      const y =
                        el.getBoundingClientRect().top +
                        window.pageYOffset +
                        yOffset;
                      window.scrollTo({ top: y, behavior: "smooth" });
                    }
                  } else {
                    setIsOpen(false);
                  }
                }}
                className="bg-[#141414] text-white block px-4 py-3 text-sm font-medium hover:bg-[#252525] transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
