import { ImageIcon } from "lucide-react";

/**
 * ImagePlaceholder — drop-in replacement for design images.
 * Swap the parent's background/usage for a real <img> later.
 */
export default function ImagePlaceholder({
  label = "Image",
  className = "",
  rounded = "rounded-xl",
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 border border-dashed border-white/15 bg-white/[0.03] text-white/30 ${rounded} ${className}`}
    >
      <ImageIcon className="h-6 w-6 shrink-0" strokeWidth={1.5} />
      <span className="px-2 text-center text-[11px] leading-tight tracking-wide uppercase">
        {label}
      </span>
    </div>
  );
}
