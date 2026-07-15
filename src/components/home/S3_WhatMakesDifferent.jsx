import {Network} from "lucide-react";
import ImagePlaceholder from "../common/ImagePlaceholder";
import Reveal, { RevealGroup, RevealItem } from "../common/Reveal";

import { BiCodeBlock } from "react-icons/bi";
import { LuSearchCode } from "react-icons/lu";
import { TbWorldCancel } from "react-icons/tb";

import Img from "../../assets/WhatMakesDifferent/whyChooseUs.png";
import vector from "../../assets/About/Vector.png";


const CARDS = [
  {
    Icon: TbWorldCancel,
    title: "Utility Over Hype",
    desc: "Every token is built to circulate, not sit idle.",
  },
  {
    Icon: LuSearchCode,
    title: "Deflationary by Design",
    desc: "Built-in burning mechanism rewards long-term holders.",
  },
  {
    Icon: Network,
    title: "Ecosystem-Driven Growth",
    desc: "Every product we launch expands what SPAY can do.",
  },
  {
    Icon: BiCodeBlock,
    title: "Powered by BNB Smart Chain",
    desc: "Proven speed and scale, battle-tested.",
  },
];

export default function WhatMakesDifferent() {
  return (
   <section className="px-4 px-6 px-3 bg-black lg:py-16">
     <div className="grid grid-cols-1 gap-12 mx-auto w-full max-w-[1500px] lg:grid-cols-[620px_1fr] xl:grid-cols-[660px_1fr] 2xl:grid-cols-[700px_1fr]">
<div className="flex order-2 justify-center justify-start w-full lg:order-1">
<div className="flex justify-center w-full xl:justify-start">
 <RevealGroup
  className="flex flex-col items-center gap-6 w-full max-w-[518px] xl:items-start"
>
  {CARDS.map(({ Icon, title, desc }) => (
    <RevealItem
      key={title}
      direction="right"
      hoverX={50}
      className="w-full max-w-[518px]"
    >
      <div className="flex items-center justify-between gap-6 p-6 min-h-[150px] w-full bg-black rounded-[20px] border-[#21C97D] feature-card border lg:p-8">
        <div className="flex flex-1 flex-col">
          <h3 className="font-Plus text-[20px] font-medium text-white">
            {title}
          </h3>

          <p className="mt-3 font-Plus text-base leading-7 text-[#C1C1C1]">
            {desc}
          </p>
        </div>

        <span className="flex items-center justify-center h-[58px] w-[58px] rounded-full border-[#21C97D] border shrink-0">
          <span className="flex items-center justify-center h-[38px] w-[38px] bg-[#21C97D] rounded-full">
            <Icon
              className="h-[18px] w-[18px] text-white"
              strokeWidth={1.8}
            />
          </span>
        </span>
      </div>
    </RevealItem>
  ))}
</RevealGroup>
</div>
</div>
      <div className="flex flex-col order-1 items-center items-start text-center text-left lg:order-2">
  <Reveal className="flex justify-center w-full lg:justify-start">
    <span className="inline-flex items-center gap-2 px-4 py-2.5 text-sm text-[#21C97D] bg-[rgba(33,201,125,0.13)] rounded-full">
      <img
        src={vector}
        alt="vector"
        className="w-3 h-3"
      />
      Why choose us
    </span>
  </Reveal>

 <div className="flex justify-center w-full lg:justify-start">
  <Reveal delay={0.05}>
    <h2 className="mt-6 max-w-[491px] text-center text-[22px] leading-tight text-white text-left sm:text-[28px] md:text-[36px] lg:text-[48px]">
      What Makes SPAY Different
    </h2>
  </Reveal>
</div>

  <div className="flex justify-center mt-8 w-full lg:justify-start">
    <img
      src={Img}
      alt="What Makes SPAY Different"
      className="w-full max-w-[600px] h-auto"
    />
  </div>
</div>
      </div>
    </section>
  );
}
