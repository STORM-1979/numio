import Link from "next/link";
import Tag from "./Tag";

export default function Hero() {
  return (
    <section className="section hero">
      <img className="hero-bg" src="/assets/hero-bg.webp" alt="" />
      <div className="container">
        <div className="hero-wrap">
          <div className="hero-text">
            <div className="reveal">
              <Tag ghost>ADVANCED FINANCE PLATFORM</Tag>
            </div>
            <h1 className="title-hero reveal" style={{ transitionDelay: "0.08s" }}>
              Your business finances, finally in focus.
            </h1>
            <p className="p-large reveal" style={{ transitionDelay: "0.16s" }}>
              Launch smarter money operations and give every team the clarity to
              move fast with real confidence.
            </p>
            <div className="hero-cta reveal" style={{ transitionDelay: "0.24s" }}>
              <Link href="/contact" className="btn btn-primary">
                Book a free demo
              </Link>
            </div>
          </div>
          <div className="hero-image-wrap reveal" style={{ transitionDelay: "0.3s" }}>
            <img
              className="hero-image"
              src="/assets/hero-dashboard.webp"
              alt="Numio finance dashboard preview"
              width={620}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
