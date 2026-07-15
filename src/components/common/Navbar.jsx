import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "../../constants";
import logo from "../../assets/logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="z-50 absolute inset-x-0 top-0 w-full">
      <nav className="flex items-center justify-between mx-auto px-6 py-6 py-[38px] max-w-[1440px] sm:px-10 lg:px-[78px]">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <img src={logo} alt="logo" className="h-10 w-auto lg:h-15"/>
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden items-center gap-8 md:flex xl:gap-10">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/" ? location.pathname === "/" && !location.hash : false;
            return (
              <li key={link.label} className="relative">
                <Link
                  to={link.href}
                  className={`font-medium text-[16px] tracking-[0.09px] transition-colors ${
                    isActive
                      ? "text-[#21c97d] font-semibold"
                      : "text-[#474747] hover:text-[#21c97d]"
                  }`}
                >
                  {link.label}
                </Link>
                {isActive && (
                  <span className="absolute left-0 h-px w-full bg-[#21c97d] -bottom-3" />
                )}
              </li>
            );
          })}
        </ul>

        {/* CTA button (desktop) */}
       <Link
  to="/buy"
  className="hidden items-center justify-center w-[123px] h-[37px] text-white font-Plus text-sm font-medium tracking-[0.23px] bg-[rgba(33,33,33,0.9)] rounded-[5px] border-[#21C97D] transition-all duration-300 tab:flex border hover:bg-[#21C97D] hover:text-black"
>
  Buy SPAY
</Link>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center p-2 text-white rounded-md border-white/15 border md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5 text-[#21c97d]" /> : <Menu className="h-5 w-5 text-[#21c97d]" />}
        </button>
      </nav>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden bg-black/95 border-b border-white/10 backdrop-blur lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-3 py-3 text-sm font-medium text-white/80 rounded-lg hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2">
                <Link
                  to="/buy"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 text-center text-sm font-medium text-white bg-[rgba(33,33,33,0.9)] rounded-[5px] border-[#21c97d] border"
                >
                  Buy SPAY
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
