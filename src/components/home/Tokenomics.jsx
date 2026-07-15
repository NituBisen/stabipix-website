import { Flame } from "lucide-react";
import tokenomicsChart from "../../assets/Tokenomics/tokenomics-chart.png"; // update path
import Reveal from "../common/Reveal";

const ROWS = [
  { label: "Token Name", value: "StabixPay" },
  { label: "Symbol", value: "SPAY", accent: true },
  { label: "Network", value: "BEP-20 (BSC)" },
  { label: "Total Supply", value: "5,000,000" },
  { label: "Live Price", value: "$1.00", highlight: true },
];

export default function Tokenomics() {
  return (
    <section
  id="tokenomics"
 className="px-4 py-20 bg-black sm:px-6 md:px-8 lg:px-20"
>    <div className="mx-auto w-full max-w-[1500px]">
 <div className="grid grid-cols-1 gap-12 gap-x-20 lg:grid-cols-[760px_minmax(0,1fr)]">
        <div className="mx-auto w-full max-w-[576px] lg:mx-0">

  {/* Badge */}
  <Reveal className="flex justify-center lg:justify-start">
    <span className="inline-flex items-center gap-2 px-4 py-2.5 text-[#21C97D] bg-[#0D2B1E] rounded-full">
      <span className="h-2 w-2 bg-[#21C97D] rounded-full" />
      Tokenomics
    </span>
  </Reveal>

  {/* Heading */}
  <Reveal
    delay={0.05}
    className="flex justify-center lg:justify-start"
  >
    <div className="flex justify-center w-full lg:justify-start">
  <h2 className="mt-6 w-full max-w-[576px] min-[480px]:text-[30px] text-center text-[#F8FAFC] leading-tight tracking-[-0.96px] text-[18px] text-left sm:text-[30px] md:text-[32px] lg:text-[48px]">
    Engineered for Stability.
    
    Built for Growth.
  </h2>
</div>
  </Reveal>

  {/* Badge */}
  <Reveal
    delay={0.15}
    className="flex justify-center mt-8 lg:justify-start"
  >
    <span className="inline-flex items-center gap-3 px-5 py-3 bg-[#052517] rounded-xl border-[#007741] border">
      <Flame className="h-4 w-4 text-orange-500" />
      <span className="text-base font-medium text-white">
        Deflationary by Design
      </span>
    </span>
  </Reveal>

  {/* Table */}
  <Reveal
    delay={0.2}
    className="flex justify-center mt-10 lg:justify-start"
  >
    <div className="overflow-hidden relative w-full bg-[#060606] rounded-[28px] border-[#007741] border">

      {/* Glow */}
      <div className="absolute left-[-180px] top-1/2 hidden h-[420px] w-[420px] bg-[#21C97D]/20 rounded-full blur-[130px] -translate-y-1/2 lg:block" />

      {ROWS.map((row, index) => (
        <div
          key={row.label}
          className={`relative z-10 flex h-[82px] items-center justify-between px-8 ${
            index !== 0 ? "border-t border-[#0E6E44]" : ""
          } ${row.highlight ? "bg-white/[0.03]" : ""}`}
        >
          <span className="text-[18px] font-normal text-white">
            {row.label}
          </span>

          <span
            className={`lg:text-[18px] font-medium ${
              row.highlight
                ? "font-semibold text-[#34E88A]"
                : row.accent
                ? "text-[#21C97D]"
                : "text-white"
            }`}
          >
            {row.value}
          </span>
        </div>
      ))}
    </div>
  </Reveal>

</div>
       <Reveal direction="left">
  <Reveal delay={0.1}>
    <div className="flex justify-center pt-[78px] w-full text-center text-left lg:justify-start">
      <p className="w-full max-w-[557px] text-[14px] leading-6 text-[#94A3B8] leading-7 leading-8 leading-[38px] sm:text-[15px] md:text-[16px] lg:text-[16px]">
        Designed for sustainability and growth. The SPAY contract includes a
        built-in deflationary mechanism to ensure long-term value preservation.
      </p>
    </div>
  </Reveal>

  <div className="flex justify-center lg:!mt-30">
    <img
      src={tokenomicsChart}
      alt="Tokenomics Chart"
      className="object-contain w-full max-w-[602px] h-auto"
    />
  </div>
</Reveal>
      </div>
      </div>
    </section>
  );
} 