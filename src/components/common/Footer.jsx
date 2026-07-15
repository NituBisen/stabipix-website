import { XIcon, InstagramIcon, YoutubeIcon, DiscordIcon } from "./SocialIcons";
import footerLogo from "../../assets/footer-logo.png";
import Reveal from "./Reveal";

const RESOURCE_LINKS = [
  "Whitepaper",
  "Smart Contract",
  "Audit Report",
  "Brand Assets",
];

const COMPANY_LINKS = ["About Us", "Careers", "Privacy Policy", "Terms of Service"];

const SOCIALS = [
  { Icon: XIcon, label: "X / Twitter" },
  { Icon: InstagramIcon, label: "Instagram" },
  { Icon: YoutubeIcon, label: "YouTube" },
  { Icon: DiscordIcon, label: "Discord" },
];

export default function Footer() {
  return (
    <footer className="px-6 pt-16 pb-10 pt-20 bg-[#00120a] sm:px-10 lg:px-20">
      <Reveal className="mx-auto max-w-[1550px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1fr_268px_268px]">
          {/* Brand column */}
          <div className="mx-auto max-w-[384px] text-center text-left md:mx-0">
            <img
  src={footerLogo}
  alt="StabixPay Logo"
  className="object-contain mx-auto h-auto w-[172px] md:mx-0"
/>
            <p className="mt-6 text-sm leading-[1.6] text-white">
              Reimagining global payments with speed, security, and borderless
              infrastructure on the Binance Smart Chain.
            </p>
            <div className="flex justify-center gap-4 mt-8 md:justify-start">
              {SOCIALS.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex items-center justify-center h-10 w-10 text-[#dffff0] bg-white/5 rounded-full border-white/10 transition-colors border hover:bg-[#21c97d] hover:text-black"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div className="text-center md:text-left">
            <h4 className="text-base font-semibold text-[#f8fafc]">Resources</h4>
            <ul className="flex flex-col gap-4 mt-6">
              {RESOURCE_LINKS.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-white transition-colors hover:text-[#21c97d]"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
         <div className="text-center md:text-left">
            <h4 className="text-base font-semibold text-[#f8fafc]">Company</h4>
            <ul className="flex flex-col gap-4 mt-6">
              {COMPANY_LINKS.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-white transition-colors hover:text-[#21c97d]"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 mt-16 pt-8 text-center border-t border-white/10 sm:flex-row text-left">
          <p className="text-xs tracking-[0.02px] text-[#64748b]">
            © 2026 StabixPay. All rights reserved.
          </p>
          <p className="text-xs text-[#64748b]">
            Designed for the future of finance.
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
