import type { Metadata } from "next";
import Navbar from "../_components/Navbar";
import Footer from "../_components/Footer";
import Banner from "../_components/Banner";
import ScrollFx from "../_components/ScrollFx";
import Tag from "../_components/Tag";
import PricingTiers from "../_components/PricingTiers";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing for every stage. Start free and scale Numio with your team — no hidden fees, ever.",
};

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="section hero hero-inner">
          <div className="container">
            <div className="header-section">
              <div className="reveal">
                <Tag>PRICING</Tag>
              </div>
              <h1 className="title-hero text-center reveal" style={{ transitionDelay: "0.08s" }}>
                Pricing that grows with you.
              </h1>
              <p className="p-large text-center reveal" style={{ transitionDelay: "0.16s" }}>
                Start for free and upgrade when your team is ready. Clear plans,
                honest fees, and no surprises down the line.
              </p>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingBottom: "100px" }}>
          <div className="container">
            <PricingTiers />
          </div>
        </section>

        <Banner />
      </main>
      <Footer />
      <ScrollFx />
    </>
  );
}
