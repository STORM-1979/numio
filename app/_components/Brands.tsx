import { brands } from "../_data";

export default function Brands() {
  const rows = [brands.slice(0, 4), brands.slice(4, 8)];
  return (
    <section className="section py-100">
      <div className="container">
        <div className="section-contain">
          <p className="brand-head p-large reveal">
            Trusted by the teams building what comes next
          </p>
          <div className="grid-brand reveal" style={{ transitionDelay: "0.1s" }}>
            {rows.map((row, ri) => (
              <div className="row-brand" key={ri}>
                {row.map((b) => (
                  <div className="item-brand" key={b}>
                    <img src={`/assets/${b}.svg`} alt="" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
