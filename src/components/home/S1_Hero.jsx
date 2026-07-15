import { FaBoltLightning, FaCoins, FaCartShopping, FaShieldHalved } from "react-icons/fa6";
import ImagePlaceholder from "../common/ImagePlaceholder";
import Reveal, { RevealGroup, RevealItem } from "../common/Reveal";
import HeroBackground from "../common/HeroBackground";
import HeroDivider from "../common/HeroDivider";
import LogoTicker from "../common/LogoTicker";
import { Link } from "react-router-dom";

import Img from "../../assets/Hero/Hero_Image.png";
import user1 from "../../assets/Hero/image1.jpg";
import user2 from "../../assets/Hero/image2.jpg";
import user3 from "../../assets/Hero/image3.jpg";
import user4 from "../../assets/Hero/image4.jpg";
import user5 from "../../assets/Hero/image5.jpg";

const avatars = [
  user1,
  user2,
  user3,
  user4,
  user5,
];

const FEATURES = [
  {
    Icon: FaBoltLightning,
    title: "Lightning-Fast",
    desc: "Payments settle in seconds, not days. Move value at the speed of internet.",
  },
  {
    Icon: FaCoins,
    title: "Near-Zero Fees",
    desc: "Built on BNB Smart Chain for costs that make sense for everyday use.",
  },
  {
    Icon: FaCartShopping,
    title: "Audited & Secure",
    desc: "Bank-grade security with a deflationary edge for long-term health.",
  },
  {
    Icon: FaShieldHalved,
    title: "Real Utility",
    desc: "Designed to be spent, not just speculated on. Real-world checkout ready.",
  },
];

export default function Hero() {
  return (
    <section className="overflow-hidden relative py-4 bg-black lg:py-5">
      <div className="z-0 absolute bottom-0 left-0 w-1/2">
          <LogoTicker />
      </div>
      <div className="px-4 lg:px-12">
        <div className="relative mx-auto min-h-auto min-h-[980px] md:min-h-[920px] lg:max-w-[1550px]">

            <div className="absolute inset-0 bg-white rounded-[24px] lg:hidden" />

            <div className="hidden lg:block">
                <HeroBackground />
            </div>

            <div className="z-10 relative px-6 pt-18 pt-16 pt-[95px] sm:px-10 md:px-12 lg:px-[60px]">

              <div className="grid grid-cols-1 items-center gap-10 gap-12 md:grid-cols-[1fr_420px] lg:grid-cols-[1fr_520px]">
                {/* Left column */}
                <div className="flex flex-col items-center text-center text-left md:items-start">
                  <Reveal direction="down">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 text-[12px] font-medium tracking-[1px] text-[#21C97D] bg-[#21C97D0F] rounded-full border-[#21C97D33] border uppercase">
                      <span className="h-2 w-2 bg-[#21C97D] rounded-full" />
                      BEP-20 PAYMENT TOKEN
                    </span>
                  </Reveal>

                  <Reveal delay={0.05}>
                    <h1 className="mt-7 max-w-[568px] text-[38px] font-Plus leading-[120%] font-400 tracking-[1px] text-[#3A3A3A] Jakarta Sans sm:text-[46px] md:text-[48px] lg:text-[52px]">
                        Powering the future of
                      
                        Money
                    </h1>
                </Reveal>

                  <Reveal delay={0.1}>
                      <p className="mt-7 max-w-[540px] leading-[30px] font-Plus font-400 text-[#6B6B6B] Jakarta Sans md:text-[17px] lg:text-[18px]">
                          StabixPay (SPAY) is a next-generation BEP-20 payment token built for
                          fast, secure, and borderless digital payments.
                      </p>
                  </Reveal>

                 <Reveal
  delay={0.15}
  className="flex flex-wrap items-center justify-center gap-4 mt-10 lg:justify-start"
>
  {/* Buy SPAY Button */}
<div className="inline-block p-[1px] bg-[linear-gradient(93.63deg,#21C97D_0.32%,#3A004D_44.47%,#21C97D_98%)] rounded-md">
  <Link
    to="/buy"
    className="flex items-center justify-center w-[123px] h-[37px] text-white font-Plus font-medium text-[14px] bg-[#212121E5] rounded-md transition-all duration-300 hover:bg-[#21C97D] hover:text-black"
  >
    Buy SPAY
  </Link>
</div>
  {/* Read Whitepaper Button */}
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

                {/* Right column - feature grid */}
                <div className="flex items-center justify-center lg:justify-end">
                    <img src={Img} alt='heroImg' className="mx-auto h-[260px] w-auto sm:h-[340px] md:h-[430px] lg:h-[480px] xl:h-[520px]"/>
                </div>

                
              </div>

              <HeroDivider />


              <div className="z-20 relative mt-[90px] px-[40px] pb-[60px] lg:mt-[140px]">
                <div className="grid grid-cols-1 gap-14 lg:grid-cols-[280px_1fr]">
                    {/* Community */}
                    <div className="flex flex-col items-center gap-3 mt-4 xs:flex-row xs:gap-0 lg:items-start">
                      <Reveal>
                          <p className="flex items-center justify-center text-[18px] font-Plus font-medium text-[#000000] Jakarta Sans lg:justify-start">
                              Our Community
                          </p>

                         <div className="hidden items-center mt-4 lg:flex">
  <div className="flex items-center justify-center lg:justify-start">
    <div className="flex shrink-0 -space-x-6">
      {avatars.map((avatar, index) => (
        <img
          key={index}
          src={avatar}
          alt=""
          className="object-cover h-14 w-14 rounded-full border-[3px] border-white"
        />
      ))}
    </div>

    <span className="ml-2 font-Plus text-[40px] font-medium text-[#000000] shrink-0">
      50+
    </span>
  </div>
</div>
                      </Reveal>
                    </div>

                    {/* Features */}
                    <div className="flex-1 pl-0 mt-0 laptop:pl-20 !-mt-12 -mt-5 lg:pl-10 xl:pl-70">
                      <Reveal>
                          <h2 className="flex items-center justify-center text-[18px] font-400 font-Plus text-[#3A3A3A] Jakarta Sans shrink-0 lg:justify-start">
                              Why the World Is Choosing SPAY?
                          </h2>
                      </Reveal>

                      <RevealGroup className="grid grid-cols-1 gap-x-[30px] gap-y-[24px] gap-y-[48px] mt-5 mt-10 sm:grid-cols-2 lg:mt-5 xl:gap-x-[30px]">
                          {FEATURES.map(({ Icon, title, desc }) => (
                              <RevealItem key={title}>
                                  {/* <div className="flex items-start gap-4 sm:gap-3 xl:gap-4">  */}
                                  <div className="flex flex-col items-center items-start gap-3 text-center text-left sm:flex-row">

                                      {/* <div className="flex items-center justify-center mt-4 h-[34px] w-[34px] h-[44px] w-[44px] bg-[#ECFFF5] rounded-full shrink-0 sm:mt-0"> */}
                                      <div className="flex items-center justify-center mt-3 h-[34px] w-[34px] h-[44px] w-[44px] bg-[#ECFFF5] rounded-full shrink-0 sm:mt-0">
                                          <Icon
                                              className="h-4 w-4 w-6 text-[#21C97D] sm:h-6"
                                              strokeWidth={2}
                                          />
                                      </div>
                                      <div className="flex-1">
                                        <h3 className="text-[16px] font-400 font-Plus text-[#3A3A3A] Jakarta Sans sm:text-[18px]">
                                            {title}
                                        </h3>

                                        <p className="mt-2 text-[14px] leading-[1.5] font-300 font-Plus text-[#7B7B7B] Jakarta Sans">
                                            {desc}
                                        </p>
                                    </div>
                                  </div>
                              </RevealItem>
                          ))}
                      </RevealGroup>
                    </div>
                </div>
              </div>

            </div>
        </div>
      </div>
    </section>
    
  );
}
