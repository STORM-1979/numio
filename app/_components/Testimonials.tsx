import Tag from "./Tag";
import { testimonials } from "../_data";

type T = (typeof testimonials)[number];

function Card({ t }: { t: T }) {
  return (
    <div className="testi-card">
      <div className="testi-head">
        <img className="quote-icon" src="/assets/quote.svg" alt="" />
        <p className="testi-quote">{t.quote}</p>
      </div>
      <div className="testi-info">
        <div className="testi-person">
          <img className="testi-avatar" src={`/assets/${t.avatar}`} alt={t.name} />
          <div>
            <div className="heading-5">{t.name}</div>
            <div className="p-large">{t.email}</div>
          </div>
        </div>
        <img className="testi-stars" src="/assets/stars.svg" alt="" />
      </div>
    </div>
  );
}

function Column({ list, dir }: { list: T[]; dir: "up" | "down" }) {
  const doubled = [...list, ...list];
  return (
    <div className="testi-col">
      <div className={`testi-track${dir === "down" ? " down" : ""}`}>
        {doubled.map((t, i) => (
          <Card key={i} t={t} />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const colA = testimonials;
  const colB = [...testimonials].reverse();
  return (
    <section className="section py-100 bg-secondary" id="testimonials">
      <div className="container">
        <div className="section-contain testi-3">
          <div className="header-section align-left">
            <div className="reveal">
              <Tag>TESTIMONIALS</Tag>
            </div>
            <h2 className="title-section max-456 reveal" style={{ transitionDelay: "0.08s" }}>
              What Numio customers say
            </h2>
            <p className="p-large max-456 reveal" style={{ transitionDelay: "0.12s" }}>
              Teams tell us how Numio tightens their operations and frees them to
              focus on the work that actually matters.
            </p>
          </div>

          <div className="testi-cols reveal">
            <div className="testi-overlay top" />
            <Column list={colA} dir="up" />
            <Column list={colB} dir="down" />
            <div className="testi-overlay bottom" />
          </div>
        </div>
      </div>
    </section>
  );
}
