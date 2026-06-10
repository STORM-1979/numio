"use client";

import { useEffect, useRef, useState } from "react";
import Tag from "./Tag";
import { features } from "../_data";

export default function CoreFeatures() {
  const [active, setActive] = useState(features[0].id);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const check = () => {
      const anchor = window.innerHeight * 0.35;
      let current = features[0].id;
      for (const f of features) {
        const el = itemRefs.current[f.id];
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top - anchor <= 0) current = f.id;
      }
      setActive(current);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    const id = window.setInterval(check, 400);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      window.clearInterval(id);
    };
  }, []);

  const go = (id: string) => {
    const el = itemRefs.current[id];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="section py-100" id="features">
      <div className="container">
        <div className="section-contain">
          <div className="header-section align-left">
            <div className="reveal">
              <Tag>CORE FEATURES</Tag>
            </div>
            <h2 className="title-section max-857 reveal" style={{ transitionDelay: "0.08s" }}>
              Built to help people and teams take charge of their money.
            </h2>
          </div>

          <div className="feature-home2">
            <div className="feature-menu">
              {features.map((f) => (
                <a
                  key={f.id}
                  href={`#${f.id}`}
                  className={active === f.id ? "current" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    go(f.id);
                  }}
                >
                  {f.label}
                </a>
              ))}
            </div>

            <div className="feature-list">
              {features.map((f) => (
                <div
                  key={f.id}
                  id={f.id}
                  className="feature-item"
                  ref={(el) => {
                    itemRefs.current[f.id] = el;
                  }}
                >
                  <div className="feature-item-head reveal">
                    <div className="p-medium text-green">{f.eyebrow}</div>
                    <h3 className="heading-3">{f.title}</h3>
                    <p className="p-large">{f.text}</p>
                  </div>
                  <div className="feature-image-wrap reveal">
                    <img className="feature-item-bg" src="/assets/feature-bg.webp" alt="" />
                    <img className="feature-image" src={`/assets/${f.image}`} alt="" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
