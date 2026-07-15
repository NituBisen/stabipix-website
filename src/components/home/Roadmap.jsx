import Reveal from "../common/Reveal";
import vector from "../../assets/About/Vector.png";
import topBg from "../../assets/Roadmap/roadmap-top.png";
import bottomBg from "../../assets/Roadmap/roadmap-bottom.png";
import RoadmapLine from "./RoadmapLine";

const MILESTONES = [
  {
    number: "1",
    quarter: "Q3 2026",
    title: "Foundation",
    items: [
      "Project Planning",
      "Smart Contract Dev",
      "BEP-20 Deployment",
      "Contract Audit",
      "Whitepaper Release",
    ],
  },
  {
    number: "2",
    quarter: "Q4 2026",
    title: "Platform Launch",
    items: [
      "SPAY Token Launch",
      "Wallet Integration",
      "QR Payment Solution",
      "Strategic Partnerships",
    ],
  },
  {
    number: "3",
    quarter: "Q1 2027",
    title: "Ecosystem Growth",
    items: [
      "Mobile Wallet App",
      "Merchant Dashboard",
      "Business Payment APIs",
      "Staking & Rewards",
    ],
  },
  {
    number: "4",
    quarter: "Q2 2027",
    title: "Global Expansion",
    items: [
      "Int'l Merchant Network",
      "Enterprise Solutions",
      "Multi-Chain Expansion",
      "Global Marketing",
    ],
  },
];

const POSITIONS = [
  { left: 130, top: 210 },
  { left: 430, top: 110 },
  { left: 800, top: 235 },
  { left: 1150, top: 130 },
];
const POINTS = [
  { left: 170, top: 280, active: true },   // Q3
  { left: 490, top: 195 },                 // Q4
  { left: 860, top: 315 },                 // Q1
  { left: 1210, top: 205 },                // Q2
];

export default function Roadmap() {
  return (
   <section
  id="roadmap"
  className="overflow-hidden relative mx-auto px-5 max-w-[1550px] bg-black sm:px-6 md:px-8 lg:px-0"
>
      {/* Top Background */}
      <img
        src={topBg}
        alt=""
       className="object-cover absolute left-0 top-32 hidden w-full h-[180px] h-[240px] h-[310px] opacity-40 opacity-100 md:block lg:top-[180px]"
      />

      {/* Bottom Background */}
      <img
        src={bottomBg}
        alt=""
        className="object-cover absolute bottom-0 left-0 hidden w-full h-[160px] h-[220px] opacity-40 opacity-100 md:block lg:h-[280px]"
      />

      <div className="z-10 relative mx-auto pt-14 max-w-[1450px] sm:pt-16 md:pt-20">

        <Reveal className="flex flex-col items-center">

          <span className="inline-flex items-center gap-2 px-4 py-2 py-2.5 text-[#21C97D] bg-[#0D2B1E] rounded-full sm:px-5">
            <img
              src={vector}
              alt=""
              className="w-3 h-3"
            />
            Roadmap
          </span>

          <h2 className="mt-6 max-w-[600px] text-center text-[28px] leading-[38px] text-white leading-[42px] leading-[50px] sm:mt-8 md:max-w-[820px] lg:text-[56px]">
            Our Journey to Global Payment Dominance
          </h2>

        </Reveal>

        {/* Desktop / Laptop Timeline Area (absolute-positioned, pixel-perfect at lg+) */}
        <div className="relative hidden mt-8 h-[660px] origin-top xl:block">
  {/* Timeline SVG */}
  <div className="absolute top-[140px] left-0 px-10 w-full">
    <RoadmapLine />
  </div>

  {/* Timeline Points */}
  {POINTS.map((point, index) => (
    <TimelinePoint
      key={index}
      left={point.left}
      top={point.top}
      active={point.active}
    />
  ))}

  {/* Roadmap Cards */}
  {MILESTONES.map((item, index) => {
    const pos = POSITIONS[index];

    return (
      <RoadmapItem
        key={item.number}
        item={item}
        left={pos.left}
        top={pos.top}
      />
    );
  })}
</div>

        {/* Tablet / Mobile Vertical Timeline */}
        <div className="relative block mt-10 pb-20 xl:hidden">
          {/* Vertical connecting line */}
          <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-white/15 -translate-x-1/2 sm:left-1/2" />

          <ul className="relative flex flex-col gap-10 sm:gap-12 md:gap-14">
            {MILESTONES.map((item, index) => (
              <li key={item.number} className="relative pl-14 sm:pl-0">
                {/* Circle marker */}
                <div className="z-10 absolute left-6 top-0 -translate-x-1/2 sm:left-1/2">
                  <div
                    className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center ${
                      item.number === "1" ? "border-[#21C97D]" : "border-white/40"
                    }`}
                  >
                    <div className="flex items-center justify-center w-7 h-7 h-8 bg-black rounded-full sm:w-8">
                      <div
                        className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full ${
                          item.number === "1" ? "bg-[#21C97D]" : "bg-white"
                        } ${
                          item.number === "1"
                            ? "shadow-[0_0_14px_#21C97D]"
                            : "shadow-[0_0_14px_rgba(33,201,125,0.8)]"
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Card */}
                <div
                  className={`w-full sm:w-[320px] md:w-[360px] ${
                    index % 2 === 0
                      ? "sm:ml-auto sm:mr-[calc(50%+2rem)]"
                      : "sm:ml-[calc(50%+2rem)] sm:mr-auto"
                  }`}
                >
                  <div className="overflow-hidden relative px-5 py-6 py-7 bg-white/[0.03] rounded-2xl border-white/10 border sm:px-6">
                    {/* Faint number watermark */}
                    <span className="absolute right-2 text-[80px] font-bold leading-none text-white/10 select-none -top-2 sm:text-[100px]">
                      {item.number}
                    </span>

                    <p className="relative text-[18px] font-medium text-white sm:text-[20px] md:text-[22px]">
                      {item.quarter}
                    </p>

                    <h3 className="relative mt-3 text-[17px] font-semibold text-white sm:text-[18px] md:text-[20px]">
                      {item.title}
                    </h3>

                    <ul className="relative mt-4 text-[14px] text-[#D8D8D8] space-y-2.5 sm:text-[15px]">
                      {item.items.map((point) => (
                        <li key={point}>• {point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
function TimelinePoint({ active = false, left, top }) {
  return (
    <div
      className="z-20 absolute -translate-x-1/2 -translate-y-1/2"
      style={{
        left,
        top,
      }}
    >
      {/* Outer Ring */}
      <div
        className={`w-14 h-14 rounded-full border flex items-center justify-center ${
          active ? "border-[#21C97D]" : "border-white/40"
        }`}
      >
        {/* Inner Circle */}
        <div className="flex items-center justify-center w-11 h-11 bg-black rounded-full">
          {/* Center Dot */}
          <div
            className={`w-5 h-5 rounded-full ${
              active ? "bg-[#21C97D]" : "bg-white"
            } ${
              active
                ? "shadow-[0_0_18px_#21C97D]"
                : "shadow-[0_0_18px_rgba(33,201,125,0.8)]"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
function RoadmapItem({ item, left, top }) {
  return (
    <div
      className="absolute w-[280px] xl:w-[280px]"
      style={{
        left,
        top,
      }}
    >
      {/* Large Number */}
      <span className="absolute top-[200px] left-[160px] text-[180px] font-bold leading-none text-white/30 select-none !w-[93px] !h-[300px]">
        {item.number}
      </span>

      {/* Quarter */}
      <p className="text-[26px] font-Plus font-medium text-white Jakarta Sans">
        {item.quarter}
      </p>

      {/* Title */}
      <h3 className="mt-20 text-[22px] font-semibold text-white">
        {item.title}
      </h3>

      {/* List */}
      <ul className="mt-7 text-[16px] text-[#D8D8D8] space-y-4">
        {item.items.map((point) => (
          <li key={point}>• {point}</li>
        ))}
      </ul>
    </div>
  );
}