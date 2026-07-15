import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal, { RevealGroup, RevealItem } from "../common/Reveal";

const QUESTIONS = [
  "What is StabixPay (SPAY)?",
  "What network does SPAY run on?",
  "Does SPAY have a burning mechanism?",
  "Where can I store my SPAY tokens?",
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section
      id="faq"
      className="px-4 px-20 px-6 py-10 bg-black md:px-8"
    >
     <div className="grid grid-cols-1 gap-12 mx-auto w-full max-w-[1400px] lg:grid-cols-2">
        {/* Heading - First on Mobile, Right on Desktop */}
        <Reveal
          direction="left"
          className="order-1 text-center text-left lg:order-2"
        >
          <div className="flex justify-center lg:justify-start">
  <span className="inline-flex items-center gap-2 px-4 py-2.5 text-sm text-[#21c97d] bg-[rgba(33,201,125,0.13)] rounded-full">
    <span className="h-2 w-2 bg-[#21c97d] rounded-full" />
    FAQ
  </span>
</div>

        <div className="flex justify-center w-full lg:justify-start">
  <Reveal delay={0.05}>
    <h2 className="mt-6 w-full max-w-[407px] text-center text-[24px] leading-tight text-white sm:text-[28px] md:text-[36px] lg:text-left text-[48px]">
      Frequently Asked Questions
    </h2>
  </Reveal>
</div>
        </Reveal>

        {/* Questions - Second on Mobile, Left on Desktop */}
        <RevealGroup className="flex flex-col order-2 gap-4 w-full lg:order-1">
          {QUESTIONS.map((q, i) => (
            <RevealItem key={q}>
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex items-center justify-between p-4 w-full text-left bg-[#101010] rounded-[10px] sm:p-5 lg:p-6"
              >
               <span className="pr-4 text-[12px] font-bold leading-5 tracking-[-0.5px] text-[#f3f4f6] sm:text-[14px] md:text-[15px] lg:text-[16px]">
  {q}
</span>

                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#f3f4f6] transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}