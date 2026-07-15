import ImagePlaceholder from "../common/ImagePlaceholder";
import Reveal from "../common/Reveal";
import HeroBackground from "../common/HeroBackground";
import bgvideo from "../../assets/BuyHero/bgvideo.mp4";

export default function BuyHero({ children }) {
  return (
    <section className="overflow-hidden relative py-4 bg-black lg:py-5">

      <div className="px-4 lg:px-5">
        <div className="relative mx-auto min-h-auto min-h-[980px] md:min-h-[920px] lg:max-w-[1550px]">
        
          <div className="absolute inset-0 bg-white rounded-[24px] lg:hidden" />

          <div className="z-0 hidden lg:block">
              <HeroBackground />
          </div>

          {/* Background Video */}
          <div className="buy-hero-video">
              <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="object-cover h-full w-full"
              >
                  <source src={bgvideo} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-white/90" />
          </div>

          <div className="z-10 relative grid grid-cols-1 gap-16 gap-8 px-5 py-16 px-10 py-30 lg:grid-cols-2">
           <div className="flex flex-col items-center px-4 pt-0 text-center md:px-10 lg:items-start text-left xl:pt-[100px]">
              <Reveal direction="down">
                <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium tracking-[0.6px] text-[#21c97d] bg-[rgba(33,201,125,0.06)] rounded-full border-[rgba(74,222,128,0.27)] border uppercase">
                  <span className="h-2 w-2 bg-[#21c97d] rounded-full" />
                  Presale Phase 1 Live
                </span>
              </Reveal>

              <Reveal delay={0.05}>
                <h1 className="mt-6 font-Plus font-normal leading-[100%] tracking-[0.0137em] text-[#3A3A3A] Jakarta Sans sm:text-[25px] lg:text-[52px]">
                  Join the SPAY Presale
                </h1>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-6 max-w-[540px] font-Plus leading-[130%] tracking-[0.0088em] text-[#6b6b6b] Jakarta Sans sm:text-[12px] lg:text-[18px]">
                  Secure Your Tokens Before Public Launch. SPAY is the
                  cornerstone of StabixPay, powering a global, borderless
                  payment infrastructure with instant settlement and
                  institutional-grade security.
                </p>
              </Reveal>

              <Reveal delay={0.15} className="flex flex-col items-center gap-4 mt-8 sm:flex-row">
                {/* Buy SPAY Button */}
  <div className="inline-block p-[1px] bg-[linear-gradient(93.63deg,#21C97D_0.32%,#3A004D_44.47%,#21C97D_98%)] rounded-md">
    <a
      href="/buy"
      className="flex items-center justify-center w-[123px] h-[37px] text-white font-Plus font-medium text-[14px] bg-[#212121E5] rounded-md transition-all duration-300 hover:bg-[#21C97D] hover:text-black"
    >
      Buy SPAY
    </a>
  </div>

                 <div className="inline-block p-[1px] bg-[linear-gradient(93.63deg,#21C97D_0.32%,#3A004D_44.47%,#21C97D_98%)] rounded-md">
    <a
      href="#"
      className="flex items-center justify-center w-[180px] h-[37px] text-[#333333] font-Plus font-medium text-[14px] bg-white rounded-md transition-all duration-300 hover:bg-[#21C97D] hover:text-white"
    >
      Read Whitepaper
    </a>
  </div>
              </Reveal>
            </div>

           <div className="flex items-center justify-center items-end w-full lg:justify-end">
  {children}
</div>
          </div>
        </div>
      </div>
    </section>
  );
}
