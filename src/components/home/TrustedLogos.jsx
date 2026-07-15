import ImagePlaceholder from "../common/ImagePlaceholder";
import Reveal from "../common/Reveal";

const LOGOS = ["Binance", "Partner Logo 2", "Partner Logo 3", "Partner Logo 4", "Partner Logo 5"];

export default function TrustedLogos() {
  return (
    <div className="bg-black py-8">
      <Reveal className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-16 gap-y-6 px-6 sm:px-10 lg:px-[100px]">
        {LOGOS.map((logo) => (
          <ImagePlaceholder
            key={logo}
            label={logo}
            className="h-8 w-28 opacity-70"
            rounded="rounded-md"
          />
        ))}
      </Reveal>
    </div>
  );
}
