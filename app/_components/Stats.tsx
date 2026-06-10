import Tag from "./Tag";
import { stats } from "../_data";

export default function Stats() {
  return (
    <section className="section py-100" id="performance">
      <div className="container">
        <div className="section-contain">
          <div className="header-section align-left">
            <div className="reveal">
              <Tag>PERFORMANCE</Tag>
            </div>
            <h2 className="title-section max-500 reveal" style={{ transitionDelay: "0.08s" }}>
              Simplify routine finance work and cut out costly errors.
            </h2>
            <p className="p-large max-500 reveal" style={{ transitionDelay: "0.12s" }}>
              Role-based permissions, two-factor authentication, and smart alerts
              keep your operations tight, traceable, and dependable.
            </p>
          </div>

          <div className="list-amount">
            {stats.map((s, i) => {
              const display =
                s.prefix + s.value.toFixed(s.decimals) + s.suffix;
              return (
                <div
                  className="amount-card reveal"
                  key={s.label}
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <div className="amount-text">
                    <span
                      className="heading-2"
                      data-countup={s.value}
                      data-decimals={s.decimals}
                      data-prefix={s.prefix}
                      data-suffix={s.suffix}
                    >
                      {display}
                    </span>
                    <img src={`/assets/${s.icon}`} alt="" />
                  </div>
                  <p className="p-large">{s.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
