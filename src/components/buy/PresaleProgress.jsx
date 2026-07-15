import Reveal, { RevealGroup, RevealItem } from "../common/Reveal";

const TIME_UNITS = [
  { value: "25", label: "Days" },
  { value: "14", label: "Hours" },
  { value: "18", label: "Mins" },
  { value: "35", label: "Secs" },
];

export default function PresaleProgress() {
  return (
    <section className="px-6 py-16 bg-black sm:px-10 lg:px-20">
      <div className="mx-auto max-w-[1550px]">
        <Reveal>
          <h2 className="text-2xl font-normal tracking-[0.55px] text-white sm:text-[40px]">
            Countdown begins
          </h2>
        </Reveal>

        <RevealGroup className="grid grid-cols-1 gap-6 mt-10 lg:grid-cols-[789px_1fr]">
          {/* Presale progress card */}
          <RevealItem className="p-8 bg-[#011a0f] rounded-2xl border-[rgba(144,144,151,0.1)] border backdrop-blur-[6px]">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="text-base text-[#d4e4fa]">Presale Progress</h3>
                <p className="mt-1 text-sm text-[#c6c6cd]">
                  Phase 1 of 3 currently active
                </p>
              </div>
              <p className="text-2xl text-[#21c97d]">65%</p>
            </div>

            <div className="flex items-center justify-between mt-6 text-xs font-medium text-[#c6c6cd]">
              <span>SOFTCAP: $250k (REACHED)</span>
              <span>HARDCAP: $1.2M</span>
            </div>

            <div className="overflow-hidden mt-4 p-px h-4 bg-[rgba(94,94,94,0.37)] rounded-full border-[rgba(69,70,77,0.1)] border">
              <div className="h-full w-[65%] bg-[#21c97d] rounded-full" />
            </div>
          </RevealItem>

          {/* Countdown card */}
          <RevealItem className="p-8 text-center bg-[#011a0f] rounded-2xl border-[rgba(144,144,151,0.1)] border backdrop-blur-[6px]">
            <p className="text-sm tracking-[1.4px] text-[#c6c6cd] uppercase">
              Presale Ends In
            </p>
            <div className="flex items-center justify-center gap-3 mt-4">
              {TIME_UNITS.map((unit, i) => (
                <div key={unit.label} className="flex items-center gap-3">
                  <div className="flex flex-col items-center">
                    <span className="text-2xl text-[#d4e4fa]">{unit.value}</span>
                    <span className="text-[10px] tracking-wide text-[#c6c6cd] uppercase">
                      {unit.label}
                    </span>
                  </div>
                  {i < TIME_UNITS.length - 1 && (
                    <span className="text-2xl font-semibold text-[#21c97d]">:</span>
                  )}
                </div>
              ))}
            </div>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
