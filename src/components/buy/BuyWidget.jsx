import {ChevronDown } from "lucide-react";
import ImagePlaceholder from "../common/ImagePlaceholder";
import Reveal from "../common/Reveal";
import { RiArrowDownLongLine } from "react-icons/ri";
import { FaDollarSign } from "react-icons/fa6";
import applePay from "../../assets/BuyHero/ApplePay.png";
import bnb from "../../assets/BuyHero/bnb.png";
import eth from "../../assets/BuyHero/ethereum.png";
import Gpay from "../../assets/BuyHero/Gpay.png";
import masterCard from "../../assets/BuyHero/mastercard.png";
import usdt from "../../assets/BuyHero/USDT_Logo.png";
import visa from "../../assets/BuyHero/visa.png";

const PAYMENT_ICONS = [
  {
    src: eth,
    alt: "Ethereum",
  },
  {
    src: usdt,
    alt: "USDT",
  },
  {
    src: bnb,
    alt: "BNB",
  },
  {
    src: visa,
    alt: "Visa",
  },
  {
    src: masterCard,
    alt: "MasterCard",
  },
  {
    src: Gpay,
    alt: "Google Pay",
  },
  {
    src: applePay,
    alt: "Apple Pay",
  },
];

export default function BuyWidget() {
  return (
    
      <Reveal
        direction="left"
        id="buy-widget"
        as="div"
        className="mx-auto p-4 py-10 max-w-[580px] w-full gradient-border bg-white rounded-[15px] !p-2 sm:p-8 md:!p-6 lg:!p-6"
      >
        <div className="flex flex-col items-center gap-4 min-[420px]:flex-row min-[420px]:justify-between">
          <h3 className="text-[20px] font-['Plus_Jakarta_Sans'] font-medium text-black sm:text-[24px]">
            Buy SPAY Tokens
          </h3>
          <span className="font-[ rounded-lg shrink-0'Plus_Jakarta_Sans'] border border-[#bdc8c5] bg-[#f1fff9] px-3 py-1.5 text-[14px] font-medium text-[#21c97d] sm:text-[16px]">
            1 SPAY = $0.80
          </span>
        </div>

        {/* You pay */}
       <div className="mt-8">
  <p className="text-[12px] font-medium font-['Plus_Jakarta_Sans'] uppercase text-[#1b1b1b]">
    You Pay
  </p>

  <div className="flex items-center justify-between mt-3 px-4 py-3 bg-[#f1fff9] rounded-xl border-[rgba(69,70,77,0.3)] border">
    <input
      type="number"
      placeholder="Enter amount"
      className="placeholder:text-[#9CA3AF] w-full text-[16px] font-medium text-[#020202] bg-transparent focus:outline-none sm:text-[18px]"
    />

    <span className="flex items-center gap-2 ml-4 px-3 py-2 bg-white rounded-lg border-[rgba(69,70,77,0.15)] shrink-0 border">
      <span className="flex items-center justify-center h-5 w-5 bg-[#21C97D] rounded-full">
        <FaDollarSign className="h-3 w-3 text-white" />
      </span>

      <span className="text-sm text-black">USDT</span>

      <ChevronDown className="h-3 w-3 text-black" />
    </span>
  </div>
</div>

        {/* Swap icon */}
        <div className="relative flex justify-center my-2">
          <span className="flex items-center justify-center h-11 w-9 w-12 bg-[#21C97D] rounded-full border-6 border-white shadow-[0px_4px_6px_-4px_#0000001A,0px_10px_15px_-3px_#0000001A] sm:h-14">
            <RiArrowDownLongLine className="h-9 w-6 w-8 text-white sm:h-12" />
          </span>
        </div>

        {/* You receive */}
       <div>
  <p className="text-[12px] font-medium font-['Plus_Jakarta_Sans'] uppercase text-[#1b1b1b]">
    You Receive
  </p>

  <div className="flex items-center justify-between mt-3 px-4 py-3 bg-[#f1fff9] rounded-xl border-[rgba(69,70,77,0.3)] border">
    
    <input
      type="number"
      placeholder="Enter amount"
      className="placeholder:text-[#9CA3AF] w-full text-[16px] font-medium text-[#020202] bg-transparent focus:outline-none sm:text-[18px]"
    />

    <span className="flex items-center gap-2 ml-4 px-3 py-2 bg-white rounded-lg border-[rgba(69,70,77,0.15)] shrink-0 border">
      <span className="flex items-center justify-center h-5 w-5 bg-[#21C97D] rounded-full">
        <FaDollarSign className="h-3 w-3 text-white" />
      </span>

      <span className="text-sm text-black">SPAY</span>

      <ChevronDown className="h-3 w-3 text-black" />
    </span>
  </div>
</div>

        {/* Summary */}
        <div className="mt-6 p-2 bg-white/50 rounded-xl sm:p-4">
          <div className="flex items-center font-['Plus_Jakarta_Sans'] justify-between text-[14px] text-[#2e2e2e]">
            <span>Bonus Applied</span>
            <span className="font-medium text-right">25% Early Access</span>
          </div>
          <div className="flex items-center mt-3 font-['Plus_Jakarta_Sans'] justify-between text-[14px] text-[#2e2e2e]">
            <span>Listing Price</span>
            <span className="font-medium">$1.00 USD</span>
          </div>
          <div className="my-4 h-px bg-[rgba(69,70,77,0.2)]" />
          <div className="flex items-center justify-between font-['Plus_Jakarta_Sans'] text-[14px] min-[420px]:text-[16px] text-[#2e2e2e]">
            <span>Total Tokens</span>
            <span className="text-[#21c97d]">125.00 SPAY</span>
          </div>
        </div>

        {/* CTA */}
        <button
          type="button"
          className="mt-6 py-3.5 w-full font-[ bg-[#21c97d] rounded-xl sm:py-4'Plus_Jakarta_Sans'] text-[16px] font-semibold text-white transition-colors hover:bg-[#1ab06c]"
        >
          Connect Wallet to Buy
        </button>

        {/* Payment Methods */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-8 sm:gap-4">
          {PAYMENT_ICONS.map(({ src, alt }) => (
            <div
              key={alt}
              className="flex items-center justify-center h-[30px] w-[40px] w-[42px] bg-[#2F3138] rounded-[8px] shadow-[0px_2px_8px_rgba(0,0,0,0.12)] transition-transform duration-200 hover:scale-105 sm:h-[32px]"
            >
              <img
                src={src}
                alt={alt}
                className="object-contain max-h-[22px] max-w-[34px]"
              />
            </div>
          ))}
        </div>

        <p className="mt-4 font-['Plus_Jakarta_Sans'] text-center text-[13px] text-[#898989]">
          Do you have a referral code?{" "}
          <span className="font-semibold text-[#298aea]">Yes</span>
        </p>
      </Reveal>

  );
}
