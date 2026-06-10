"use client";

import { useState } from "react";
import Tag from "./Tag";
import { keyValues } from "../_data";

export default function KeyValues() {
  const [active, setActive] = useState(0);

  const Card = ({ index }: { index: number }) => {
    const item = keyValues[index];
    const isActive = active === index;
    return (
      <div
        className={`kv-card${isActive ? " active" : ""}`}
        onMouseEnter={() => setActive(index)}
        onFocus={() => setActive(index)}
        tabIndex={0}
      >
        <div className="kv-num">{item.num}</div>

        <div className="kv-collapsed">
          <img src={`/assets/${item.icon}`} alt="" />
          <div className="heading-4 text-center">{item.title}</div>
        </div>

        <div className="kv-expanded">
          <h3 className="heading-4">{item.title}</h3>
          <p className="p-large">{item.text}</p>
        </div>

        <div className="kv-expanded">
          <span className="kv-logo">
            Numio<span style={{ color: "var(--text-green)" }}>.</span>
          </span>
        </div>
      </div>
    );
  };

  return (
    <section className="section py-100">
      <div className="container">
        <div className="section-contain">
          <div className="header-section">
            <div className="reveal">
              <Tag>WHAT MATTERS</Tag>
            </div>
            <h2 className="title-section max-857 reveal" style={{ transitionDelay: "0.08s" }}>
              A modern platform reshaping how finance teams operate.
            </h2>
          </div>

          <div className="kv-grid reveal">
            <Card index={0} />
            <Card index={1} />
            <div className="kv-image-cell">
              <img src="/assets/kv-image.webp" alt="" />
            </div>
            <Card index={2} />
          </div>
        </div>
      </div>
    </section>
  );
}
