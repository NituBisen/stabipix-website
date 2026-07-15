import ImagePlaceholder from "../common/ImagePlaceholder";
import Reveal from "../common/Reveal";
import Img from "../../assets/About/about.png";
import vector from "../../assets/About/Vector.png";

const ITEMS = [
  {
    title: "Our Mission",
    desc: "Tearing down the friction of traditional banking for faster, fairer money movement.",
  },
  {
    title: "Our Vision",
    desc: "Connecting Traditional Finance with decentralized global infrastructure.",
  },
];

const STATS = [
  { label: "Max Supply", value: "5M" },
  { label: "Network", value: "BNB" },
];

export default function MissionVision() {
  return (
    <section
      id="about"
      className="px-5 py-16 bg-black sm:px-8 md:px-10 lg:px-[12px]"
    >
      <div className="grid grid-cols-1 items-center gap-14 gap-20 mx-auto max-w-[1550px] lg:grid-cols-2">
        {/* Left Image */}

        <Reveal
  direction="right"
  className="order-2 w-full lg:order-1"
>
  <div className="flex justify-center w-full lg:justify-start">
    <img
      src={Img}
      alt="about_img"
      className="object-contain h-auto w-full max-w-[320px] sm:max-w-[420px] md:max-w-[520px] lg:max-w-full"
    />
  </div>
</Reveal>
        {/* Right Content */}

       <div className="flex flex-col order-1 items-center items-start mx-auto mx-0 max-w-[576px] text-center text-left lg:order-2">
  <div className="flex justify-center w-full lg:justify-start">
  <Reveal>
    <span className="inline-flex items-center gap-2 px-4 py-2.5 text-[15px] text-[#21C97D] bg-[rgba(33,201,125,0.13)] rounded-full">
      <img
        src={vector}
        alt="vector"
        className="h-3 w-3"
      />
      About Us
    </span>
  </Reveal>
</div>

  <Reveal delay={0.05}>
    <h2 className="mt-6 w-full max-w-[438px] text-center text-[28px] leading-tight text-white text-[25px] sm:text-[25px] md:text-[38px] lg:text-left">
      A New Standard for Global Payment
    </h2>
  </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[510px] font-400 font-Plus text-[16px] leading-6 text-[#E1E1E1] Jakarta Sans sm:text-[17px] lg:text-[18px]" >
              The world doesn&apos;t need another cryptocurrency — it needs a
              better way to pay. We built StabixPay as a blockchain payment token
              engineered for real adoption.
            </p>
          </Reveal>

          {/* Mission & Vision */}

          <div className="flex flex-col gap-7 mt-10 w-full">
            {ITEMS.map(({ title, desc }, i) => (
              <Reveal
                key={title}
                delay={0.15 + i * 0.05}
              >
                <div className="flex justify-center lg:justify-start">
                  <div className="flex items-start gap-3">
                    <span className="flex items-center justify-center h-6 w-6 rounded-full border-[#21C97D] mission-dot shrink-0 border">
                      <span className="h-2 w-2 bg-[#21C97D] rounded-full mission-dot-inner" />
                    </span>

                    <div className="max-w-[420px] text-left">
                      <h3 className="font-Plus text-[16px] font-700 font-bold text-white Jakarta Sans">
                        {title}
                      </h3>

                      <p className="mt-2 font-Plus text-[14px] leading-7 text-[#9CA3AF] Jakarta Sans">
                        {desc}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Stats */}

         <div className="relative mt-10 w-full">

  {/* Green Glow */}
 <div className="absolute right-[-100px] top-1/2 hidden h-[970px] w-[420px] bg-[#21C97D]/20 rounded-full blur-[100px] -translate-y-1/2 xl:block" />

  <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2">
    {STATS.map(({ label, value }, i) => (
      <Reveal key={label} delay={0.25 + i * 0.05}>
        <div className="gradient-border rounded-2xl xl:w-[280px]">
          <div className="flex flex-col justify-center p-7 h-[98px] rounded-2xl stat-card">
            <h3 className="text-[30px] font-bold text-[#21C97D]">
              {value}
            </h3>

            <p className="mt-3 text-[12px] font-semibold tracking-[1px] text-[#7D8596] uppercase">
              {label}
            </p>
          </div>
        </div>
      </Reveal>
    ))}
  </div>

</div>

        </div>
      </div>
    </section>
  );
}
