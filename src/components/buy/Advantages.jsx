import { Tag, Flame, TrendingUp } from "lucide-react";
import Reveal, { RevealGroup, RevealItem } from "../common/Reveal";

const ITEMS = [
  {
    Icon: Tag,
    title: "Exclusive Low Price",
    desc: "Acquire SPAY at $0.80 before it lists on exchanges at $1.00 minimum, securing instant potential gains.",
  },
  {
    Icon: Flame,
    title: "Deflationary Model",
    desc: "Every SPAY transaction triggers a 1% burn mechanism, reducing supply and increasing scarcity over time.",
  },
  {
    Icon: TrendingUp,
    title: "Staking Multiplier",
    desc: "Presale participants get an exclusive +5% APR boost on all SPAY staking pools for the first 12 months.",
  },
];

export default function Advantages() {
  return (
    <section className="px-6 mx-auto px-12 max-w-[1550px] bg-black sm:px-8 lg:py-16">
      <div className="mx-auto max-w-[1350px]">
        <Reveal className="text-center">
          <h2 className="text-2xl text-[#ecfff6] sm:text-[40px]">
            Presale Advantages
          </h2>
        </Reveal>

        <RevealGroup className="grid grid-cols-1 gap-6 mt-14 sm:grid-cols-3">
          {ITEMS.map(({ Icon, title, desc }) => (
            <RevealItem key={title}>
             <div className="p-[1px] bg-[linear-gradient(93.63deg,#21C97D_0.32%,#3A004D_44.47%,#21C97D_98%)] rounded-2xl">
  <div className="p-8 h-full bg-[#0D0D0D] rounded-2xl">
                <Icon className="h-7 w-7 text-[#21c97d]" strokeWidth={1.5} />
                <h3 className="mt-6 text-base text-[#ecfff6]">{title}</h3>
                <p className="mt-3 text-base leading-relaxed text-[#c6c6cd]">
                  {desc}
                </p>
              </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
