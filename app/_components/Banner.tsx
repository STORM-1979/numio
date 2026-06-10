import Link from "next/link";
import Tag from "./Tag";

export default function Banner() {
  return (
    <section className="section banner">
      <div className="banner-wordmark" aria-hidden="true">
        Numio
      </div>
      <img className="banner-gradient" src="/assets/banner-gradient.svg" alt="" />
      <div className="container">
        <div className="header-section">
          <div className="reveal">
            <Tag>GET A PERSONALIZED DEMO</Tag>
          </div>
          <h2 className="title-section max-600 reveal" style={{ transitionDelay: "0.08s" }}>
            Ready to see the Numio platform in action?
          </h2>
          <div className="reveal" style={{ transitionDelay: "0.16s" }}>
            <Link href="/contact" className="btn btn-primary">
              Book a free demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
