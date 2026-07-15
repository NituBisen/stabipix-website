import Reveal, { RevealGroup, RevealItem } from "../common/Reveal";

const STEPS = [
  {
    number: "1",
    title: "Connect Wallet",
    desc: "Link your MetaMask or Trust Wallet using the 'Connect' button.",
  },
  {
    number: "2",
    title: "Select Currency",
    desc: "Choose USDT, BNB, or ETH to use for your investment.",
  },
  {
    number: "3",
    title: "Enter Amount",
    desc: "Input how much you want to pay and review your SPAY tokens.",
  },
  {
    number: "4",
    title: "Confirm Buy",
    desc: "Authorize the transaction in your wallet to secure your tokens.",
  },
];

export default function HowToBuy() {
  return (
   <section className="overflow-visible relative px-6 py-16 bg-black sm:px-10 lg:px-20">
    {/* Green Glow */}
 <div
  className="absolute hidden h-[400px] w-[900px] rounded-full pointer-events-none -bottom-[320px] -left-[280px] lg:block"
  style={{
    background:
      "radial-gradient(circle, rgba(33,201,125,0.35) 0%, rgba(33,201,125,0.18) 35%, rgba(33,201,125,0.08) 60%, transparent 80%)",
    filter: "blur(100px)",
    zIndex: 0,
  }}
/>

  <div className="z-10 relative mx-auto max-w-[1500px]">
      <div className="mx-auto max-w-[1500px]">
        <Reveal className="text-center">
          <h2 className="text-2xl text-[#e2fff2] sm:text-[40px]">
            4 Simple Steps to Buy
          </h2>
        </Reveal>

        <RevealGroup className="relative grid grid-cols-1 gap-12 gap-0 mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <RevealItem
  key={step.number}
  className="relative flex flex-col items-center text-center group"
>
              {i < STEPS.length - 1 && (
                <span className="absolute top-8 left-1/2 hidden h-[3px] w-full bg-gradient-to-r from-[rgba(33,201,125,0.3)] to-transparent pointer-events-none lg:block" />
              )}
             <span
  className="relative flex items-center justify-center h-16 w-16 text-base text-[#21c97d] bg-[#00180d] rounded-full border-[#21c97d] transition-all duration-300 border group-hover:shadow-[0_0_20px_rgba(33,201,125,0.6)]"
>
  <span
    className="absolute inset-0 bg-[#21c97d]/30 rounded-full blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
  />
  <span className="z-10 relative">
    {step.number}
  </span>
</span>
              <h3 className="mt-6 text-lg text-[#e2fff2]">{step.title}</h3>
              <p className="mt-3 max-w-[230px] text-sm text-[#d2d2d2]">
                {step.desc}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
      </div>
    </section>
  );
}
