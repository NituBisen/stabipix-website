

import binance from "../../assets/Ticker/binance.png";
import coinbase from "../../assets/Ticker/coinbase.png";
import bitcoin from "../../assets/Ticker/bitcoin.png";
import tether from "../../assets/Ticker/tether.png";
import bitmex from "../../assets/Ticker/bitmex.png";

const logos = [
  {
    src: binance,
    alt: "Binance",
  },
  {
    src: coinbase,
    alt: "Coinbase",
  },
  {
    src: bitcoin,
    alt: "Bitcoin",
  },
  {
    src: tether,
    alt: "Tether",
  },
  {
    src: bitmex,
    alt: "BitMEX",
  },
];

export default function LogoTicker() {
  return (
    <section className="ticker">
      <div className="ticker-track">

        {[...logos, ...logos].map((logo, index) => (
          <div
            className="ticker-item"
            key={`${logo.alt}-${index}`}
          >
            <img
              src={logo.src}
              alt={logo.alt}
            />
          </div>
        ))}

      </div>
    </section>
  );
}