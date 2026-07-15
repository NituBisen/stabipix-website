import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import Hero from "../components/home/S1_Hero";
import MissionVision from "../components/home/S2_MissionVision";
import WhatMakesDifferent from "../components/home/S3_WhatMakesDifferent";
import UseCases from "../components/home/UseCases";
import Roadmap from "../components/home/Roadmap";
import Tokenomics from "../components/home/Tokenomics";
import FAQ from "../components/home/FAQ";

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main>
        <Hero />
        <MissionVision />
        <WhatMakesDifferent />
        <UseCases />
        <Roadmap />
        <Tokenomics />
         <FAQ />
       </main> 
      <Footer />
    </div>
  );
}
