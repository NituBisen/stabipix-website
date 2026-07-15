import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import BuyHero from "../components/buy/BuyHero";
import BuyWidget from "../components/buy/BuyWidget";
import PresaleProgress from "../components/buy/PresaleProgress";
import Advantages from "../components/buy/Advantages";
import HowToBuy from "../components/buy/HowToBuy";
import CTABanner from "../components/buy/CTABanner";

export default function Buy() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main>
        <BuyHero>
          <BuyWidget />
        </BuyHero>
        <PresaleProgress />
        <Advantages />
        <HowToBuy />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
