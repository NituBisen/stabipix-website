import Reveal from "../common/Reveal";
import ctaBg from "../../assets/cta-bg.png";
import coinImg from "../../assets/coin.png";

export default function CTABanner() {
  return (
    <section className="px-5 px-12 py-5 bg-black sm:px-8 md:px-10 lg:py-16 xl:px-[80px]">
      <Reveal>
       <div
  className="overflow-hidden relative mx-auto min-h-[260px] rounded-[24px] border-[#2B2B2B] border lg:min-h-[270px]"
  style={{
    backgroundImage: `url(${ctaBg})`,
    backgroundSize: "101% 300%",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
          {/* Left Content */}
<div className="z-10 relative flex flex-col items-center px-6 py-10 px-16 py-14 max-w-[640px] text-center text-left sm:px-10 md:px-12 lg:items-start">
  {/* Heading */}
  <h2 className="text-white text-[28px] leading-tight sm:text-[30px] md:text-[42px] lg:text-[30px]">
  Don't miss your chance to be part of the future of digital payments.
</h2>

  {/* Coin - Mobile Only */}
  <img
  src={coinImg}
  alt="SPAY Coin"
  className="mt-8 w-[160px] sm:w-[200px] md:w-[220px] lg:hidden"
/>

  {/* Button */}
 <button
  className="mt-8 h-[56px] w-full max-w-[340px] text-[20px] font-semibold text-white text-[25px] bg-[#21C97D] rounded-[18px] transition hover:bg-[#1ab86e] sm:text-[20px] lg:mt-10"
>
  Connect Wallet to Buy
</button>
</div>

          {/* Right Coin */}
         {/* Desktop Coin */}
<div className="absolute right-6 top-1/2 hidden -translate-y-1/2 lg:block xl:right-[60px]">
  <img
    src={coinImg}
    alt="SPAY Coin"
    className="w-[180px] xl:w-[250px]"
  />
</div>
        </div>
      </Reveal>
    </section>
  );
}