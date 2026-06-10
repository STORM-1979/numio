import Tag from "./Tag";

export default function About() {
  return (
    <section className="section py-100" id="about">
      <div className="container">
        <div className="section-contain">
          <div className="header-section">
            <div className="reveal">
              <Tag>WHY NUMIO</Tag>
            </div>
            <h2 className="title-section max-700 reveal" style={{ transitionDelay: "0.08s" }}>
              Thoughtful tools for finance that simply works.
            </h2>
          </div>

          <div className="bento-row">
            <div className="bento-card reveal">
              <div className="bento-card-header">
                <h3 className="heading-3">Effortless Performance</h3>
                <p className="p-large">
                  Run your day-to-day money operations on software that stays
                  fast and stays out of your way.
                </p>
              </div>
              <div className="bento-image-wrap">
                <img className="bento-image" src="/assets/bento-1.webp" alt="" />
              </div>
            </div>

            <div className="bento-card sage reveal" style={{ transitionDelay: "0.12s" }}>
              <div className="bento-card-header">
                <h3 className="heading-3">Transparent Pricing</h3>
                <p className="p-large">
                  Clear, predictable fees on every transaction — no surprises and
                  no fine print to decode.
                </p>
              </div>
              <div className="bento-image-wrap">
                <img className="bento-image" src="/assets/bento-2.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
