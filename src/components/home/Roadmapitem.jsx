import React from "react";

/**
 * RoadmapItem
 * ------------------------------------------------------------------
 * Renders a single milestone: quarter label, title, bullet list and
 * the large translucent background numeral.
 *
 * In "desktop" layout, the three text blocks are absolutely
 * positioned using pixel styles computed by the parent (Roadmap.jsx)
 * from the milestone config, so the whole composition stays
 * data-driven instead of hardcoded per-card JSX.
 *
 * In "mobile" layout the same content renders in normal document
 * flow, stacked vertically, next to a simple vertical line + node.
 * ------------------------------------------------------------------
 */
export default function RoadmapItem({
  milestone,
  quarterStyle,
  contentStyle,
  numberStyle,
  isVisible = true,
  delayMs = 0,
  layout = "desktop",
}) {
  const { quarter, title, bullets, number, nodeColor } = milestone;

  const revealClass = `transition-all duration-700 ease-out ${
    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
  }`;
  const revealStyle = { transitionDelay: `${delayMs}ms` };

  if (layout === "mobile") {
    const isGreen = nodeColor === "green";
    return (
      <div
        className={`relative flex gap-5 pb-12 last:pb-0 ${revealClass}`}
        style={revealStyle}
      >
        {/* vertical rail */}
        <div className="relative flex flex-shrink-0 flex-col items-center w-6">
          <span
            className={`z-10 mt-1 block h-3 w-3 rounded-full ${
              isGreen
                ? "bg-green-500 shadow-[0_0_12px_4px_rgba(34,197,94,0.55)]"
                : "bg-white shadow-[0_0_10px_3px_rgba(255,255,255,0.35)]"
            }`}
          />
          <span className="flex-1 mt-1 w-px bg-gradient-to-b from-green-500/30 to-white/10" />
        </div>

        <div className="relative flex-1">
          <span className="font-['Plus_Jakarta_Sans'] text-base font-medium tracking-wide text-slate-300">
            {quarter}
          </span>
          <h3 className="relative mt-2 font-['Plus_Jakarta_Sans'] text-xl font-bold text-white">
            {title}
          </h3>
          <ul className="relative mt-3 space-y-1.5">
            {bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-2 font-['Plus_Jakarta_Sans'] text-sm text-slate-400"
              >
                <span className="flex-shrink-0 mt-2 h-1 w-1 bg-slate-500 rounded-full" />
                {b}
              </li>
            ))}
          </ul>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -right-1 -top-2 select-none font-['Plus_Jakarta_Sans'] text-[96px] font-black leading-none ${
              isGreen ? "text-green-500/10" : "text-slate-500/10"
            }`}
          >
            {number}
          </span>
        </div>
      </div>
    );
  }

  // Desktop / scaled layout — absolutely positioned within the
  // 1181x460 reference frame (see Roadmap.jsx for the coordinates).
  return (
    <>
      <div
        className={`absolute select-none font-['Plus_Jakarta_Sans'] text-lg font-medium tracking-wide text-slate-300 ${revealClass}`}
        style={{ ...quarterStyle, ...revealStyle }}
      >
        {quarter}
      </div>

      <div
        className={`absolute w-[260px] ${revealClass}`}
        style={{ ...contentStyle, ...revealStyle }}
      >
        <h3 className="z-10 relative font-['Plus_Jakarta_Sans'] text-xl font-bold text-white">
          {title}
        </h3>
        <ul className="z-10 relative mt-3 space-y-2">
          {bullets.map((b) => (
            <li
              key={b}
              className="flex items-start gap-2 font-['Plus_Jakarta_Sans'] text-sm leading-snug text-slate-400"
            >
              <span className="flex-shrink-0 mt-1.5 h-1 w-1 bg-slate-500 rounded-full" />
              {b}
            </li>
          ))}
        </ul>
      </div>

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute select-none font-['Plus_Jakarta_Sans'] text-[200px] font-black leading-none ${
          nodeColor === "green" ? "text-green-500/[0.16]" : "text-slate-500/[0.14]"
        } ${revealClass}`}
        style={{ ...numberStyle, ...revealStyle }}
      >
        {number}
      </div>
    </>
  );
}