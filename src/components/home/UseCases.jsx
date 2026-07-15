import {
  Globe2,
  Store,
  ArrowLeftRight,
  ShoppingCart,
  Wallet,
  Users,
  Building2,
  Layers,
  CreditCard,
  Boxes,
  Code2,
  Gem,
  Vote,
  ShieldCheck,
} from "lucide-react";
import remittanceImg from "../../assets/UseCases/remittance.png";
import Reveal, { RevealGroup, RevealItem } from "../common/Reveal";
import useCasesBg from "../../assets/UseCases/usecases-bg.png";
const CARD_CLASS =
  "rounded-[15px] border backdrop-blur-[10px] p-8 lg:p-10 flex flex-col";

export default function UseCases() {
  return (
   <section
  id="use-cases"
  className="overflow-hidden relative px-5 mx-auto px-12 px-8 py-20 max-w-[1550px] md:px-10"
  style={{
    backgroundImage: `url(${useCasesBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
  <div className="absolute inset-0 bg-black/70"></div>
      <div className="z-10 relative mx-auto max-w-[1200px]">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2.5 text-sm text-[#21c97d] bg-[rgba(33,201,125,0.13)] rounded-full">
            <span className="h-2 w-2 bg-[#21c97d] rounded-full" />
            Usecases
          </span>
          <h2 className="mx-auto mt-6 max-w-[555px] font-Plus text-[28px] leading-tight text-white Jakarta Sans sm:text-[28px] md:text-[30px] lg:text-[48px]">
            A Token Built for Real Life
          </h2>
        </Reveal>

       <RevealGroup className="grid grid-cols-1 gap-x-6 gap-y-10 mt-16 md:grid-cols-2 xl:grid-cols-3">
         <RevealItem className="p-8 min-h-[322px] w-full bg-[#0C110E] rounded-2xl border-[#1D4736] border xl:w-[384px]">
            <IconBadge Icon={Globe2} />
            <h3 className="mt-6 text-[16px] font-Plus font-Medium text-[#e2e2e2] Jakarta Sans sm:text-[16px] md:text-[20px] lg:text-[24px]">
              Global Digital Payments
            </h3>
            <p className="mt-4 text-base text-[#b9cacb] sm:text-[14px] md:text-[16px] lg:text-[16px]">
              Move money across the world in seconds — no banks, no borders,
              no waiting. Experience 24/7 liquidity without regional
              restrictions.
            </p>
          </RevealItem>

        <RevealItem className="p-8 min-h-[322px] w-full bg-[#0C110E] rounded-2xl border-[#1D4736] border xl:w-[384px]">
            <IconBadge Icon={Store} />
            <h3 className="mt-6 text-2xl font-Medium text-[#e2e2e2] lg:text-[24px]">
              Merchant Payment Solutions
            </h3>
            <p className="mt-4 text-base text-[#b9cacb] lg:text-[16px]">
              Accept SPAY effortlessly through QR codes, gateways, and
              checkout integrations. Real-time settlement for physical and
              digital retail.
            </p>
          </RevealItem>

         <RevealItem
  className="flex flex-col justify-between row-span-2 p-8 w-full min-h-[420px] h-auto bg-[#0C110E] rounded-2xl border-[#1D4736] border md:col-span-2 xl:col-span-1">
            <div>
              <IconBadge Icon={ArrowLeftRight} />
              <h3 className="mt-6 text-2xl font-Medium text-[#e2e2e2] lg:text-[24px]">
                Cross-Border Remittances
              </h3>
              <p className="mt-4 text-base text-[#b9cacb] lg:text-[16px]">
                Send money home instantly, for a fraction of the cost of
                traditional transfers. Bypass intermediate banks and
                predatory conversion fees.
              </p>
            </div>
           <img
 src={remittanceImg}
 alt=""
 className="object-cover mt-8 w-full h-52 rounded-xl sm:h-64 lg:h-[290px]"
/>
          </RevealItem>

          <RevealItem className="p-8 min-h-[322px] w-full bg-[#0C110E] rounded-2xl border-[#1D4736] border xl:w-[384px]">
            <IconBadge Icon={ShoppingCart} />
            <h3 className="mt-6 text-2xl font-Medium text-[#e2e2e2] lg:text-[24px]">
              E-Commerce Integration
            </h3>
            <p className="mt-4 text-base text-[#b9cacb] lg:text-[16px]">
              Plug SPAY into any online store for fast, frictionless crypto
              checkout. Web3-native shopping experiences with zero chargeback
              risk.
            </p>
          </RevealItem>

          <RevealItem className="p-8 min-h-[322px] w-full bg-[#0C110E] rounded-2xl border-[#1D4736] border xl:w-[384px]">
            <IconBadge Icon={Wallet} />
            <h3 className="mt-6 text-2xl font-Medium text-[#e2e2e2] lg:text-[24px]">
              Payroll &amp; Salary Distribution
            </h3>
            <p className="mt-4 text-base text-[#b9cacb] lg:text-[16px]">
              Pay your team, freelancers, and contractors — securely,
              transparently, instantly. Streamline mass payouts with
              verifiable on-chain history.
            </p>
          </RevealItem>

          <RevealItem className="p-8 min-h-[322px] w-full bg-[#0C110E] rounded-2xl border-[#1D4736] border xl:w-[384px]">
            <IconBadge Icon={Users} />
            <h3 className="mt-6 text-2xl font-Medium text-[#e2e2e2] lg:text-[24px]">
              Peer-to-Peer Transfers
            </h3>
            <p className="mt-4 text-base text-[#b9cacb] lg:text-[16px]">
              Send funds wallet-to-wallet in moments, with fees that barely
              register. Social payments reimagined for the decentralized era.
            </p>
          </RevealItem>

         <RevealItem className="p-8 min-h-[322px] w-full bg-[#0C110E] rounded-2xl border-[#1D4736] border xl:w-[384px]">
            <IconBadge Icon={Building2} />
            <h3 className="mt-6 text-2xl font-Medium text-[#e2e2e2] lg:text-[24px]">
              Business Settlements
            </h3>
            <p className="mt-4 text-base text-[#b9cacb] lg:text-[16px]">
              Settle B2B deals and invoices on-chain — no delays, no
              middlemen. Programmable escrow and smart contract-backed
              commercial agreements.
            </p>
          </RevealItem>
<RevealItem
  className="overflow-hidden relative p-8 h-auto h-[322px] w-full bg-[radial-gradient(circle_at_top_right,#164A31,transparent_60%),#0E1914] rounded-2xl border-[#21C97D] border sm:w-full md:w-full xl:w-[384px]"
>
  {/* Green Glow */}
  <div className="absolute h-56 w-56 bg-[#21C97D]/20 rounded-full blur-[90px] -right-20 -bottom-20" />

  {/* Icon */}
  <span className="relative flex items-center justify-center h-12 w-12 bg-[#21C97D] rounded-lg">
    <Layers className="h-5 w-5 text-black" />
  </span>

  {/* Heading */}
  <h3 className="relative mt-8 text-[20px] font-Medium text-[#21C97D] lg:text-[24px]">
    DeFi Compatibility
  </h3>

  {/* Description */}
  <p className="relative mt-4 leading-8 text-[#C8C8C8] lg:text-[16px]">
    Plug into liquidity pools, lending protocols and future yield strategies.
    Your capital enhanced by decentralized infrastructure.
  </p>
</RevealItem>

           <RevealItem className="p-8 w-full min-h-[322px] bg-[#0C110E] rounded-2xl border-[#1D4736] border lg:w-[384px]">
            <IconBadge Icon={CreditCard} />
            <h3 className="mt-6 text-2xl font-Medium text-[#e2e2e2] lg:text-[24px]">
              Crypto Wallet Payments
            </h3>
            <p className="mt-4 text-base text-[#b9cacb]">
              Store, send, and spend SPAY across every major BEP-20 wallet.
              Full interoperability with the Binance Smart Chain ecosystem.
            </p>
          </RevealItem>

         <RevealItem className="flex flex-col justify-between gap-8 p-8 w-full min-h-[322px] bg-[#0C110E] rounded-2xl border-[#1D4736] border md:col-span-2 lg:flex-row xl:col-span-2">
  <div className="max-w-[224px]">
    <span className="flex items-center justify-center h-16 w-16 bg-[rgba(33,201,125,0.2)] rounded-lg border-[rgba(33,201,125,0.4)] border">
      <Boxes className="h-8 w-8 text-[#21c97d]" strokeWidth={1.5} />
    </span>

    <h3 className="mt-6 text-2xl font-Medium text-[#e2e2e2] lg:text-[24px]]">
      Ecosystem Utility
    </h3>

    <p className="mt-4 text-base leading-7 text-[#b9cacb] lg:text-[16px]">
      The beating heart of every future StabixPay product, API, and service.
      One token, infinite potential applications.
    </p>
  </div>

  <div className="grid grid-cols-2 gap-4 w-full h-[200px] lg:w-[420px]">
    <MiniItem Icon={Code2} label="Protocol API" />
    <MiniItem Icon={Gem} label="Asset Minting" />
    <MiniItem Icon={Vote} label="DAO Voting" />
    <MiniItem Icon={ShieldCheck} label="Safety Module" />
  </div>
</RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}

function IconBadge({ Icon }) {
  return (
    <span className="flex items-center justify-center h-12 w-12 bg-[rgba(33,201,125,0.1)] rounded-[4px] border-[rgba(33,201,125,0.2)] border">
      <Icon className="h-5 w-5 text-[#21c97d]" strokeWidth={1.5} />
    </span>
  );
}

function MiniItem({ Icon, label }) {
  return (
    <div className="flex items-center gap-4 p-5 bg-[rgba(18,20,20,0.5)] rounded-[4px] border-[rgba(58,73,75,0.2)] border">
      <Icon className="h-[22px] w-[22px] text-[#21c97d] shrink-0" strokeWidth={1.5} />
      <span className="text-xs font-medium tracking-[0.6px] text-[#e2e2e2]">
        {label}
      </span>
    </div>
  );
}
