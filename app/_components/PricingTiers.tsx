"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    blurb: "For individuals getting their finances in order.",
    monthly: 0,
    annual: 0,
    features: [
      "1 connected account",
      "Basic spend tracking",
      "Scheduled payments",
      "Email support",
    ],
    featured: false,
  },
  {
    name: "Growth",
    blurb: "For teams that need control and automation.",
    monthly: 49,
    annual: 39,
    features: [
      "Up to 10 accounts",
      "Advanced permissions",
      "Real-time reconciliation",
      "Priority support",
      "API access",
    ],
    featured: true,
  },
  {
    name: "Scale",
    blurb: "For organizations operating at full speed.",
    monthly: null,
    annual: null,
    features: [
      "Unlimited accounts",
      "SSO & audit logs",
      "Dedicated manager",
      "Custom compliance",
      "99.9% uptime SLA",
    ],
    featured: false,
  },
];

export default function PricingTiers() {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="section-contain">
      <div className="billing-toggle reveal">
        <button
          className={!annual ? "active" : ""}
          onClick={() => setAnnual(false)}
          type="button"
        >
          Monthly
        </button>
        <button
          className={annual ? "active" : ""}
          onClick={() => setAnnual(true)}
          type="button"
        >
          Annual <span className="save">−20%</span>
        </button>
      </div>

      <div className="pricing-grid">
        {plans.map((p, i) => {
          const price = annual ? p.annual : p.monthly;
          return (
            <div
              className={`price-card${p.featured ? " featured" : ""} reveal`}
              key={p.name}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="price-card-top">
                <div className="price-name">
                  <h3 className="heading-4">{p.name}</h3>
                  {p.featured && <span className="popular-tag">Most popular</span>}
                </div>
                <p className="p-large">{p.blurb}</p>
              </div>

              <div className="price-amount">
                {price === null ? (
                  <span className="heading-2">Custom</span>
                ) : (
                  <>
                    <span className="heading-2">${price}</span>
                    <span className="price-per">/mo</span>
                  </>
                )}
              </div>

              <Link
                href="/contact"
                className={`btn ${p.featured ? "btn-primary" : "btn-ghost"}`}
                style={{ width: "100%" }}
              >
                {price === null ? "Talk to sales" : "Get started"}
              </Link>

              <ul className="price-features">
                {p.features.map((f) => (
                  <li key={f}>
                    <span className="check" aria-hidden="true">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
