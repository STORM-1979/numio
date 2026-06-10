"use client";

import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="contact-success reveal in">
        <div className="contact-success-mark">✓</div>
        <h3 className="heading-3">Thanks — we&apos;ll be in touch.</h3>
        <p className="p-large">
          Your message is on its way to the Numio team. Expect a reply within one
          business day.
        </p>
      </div>
    );
  }

  return (
    <form
      className="contact-form reveal"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="form-row">
        <label className="field">
          <span>First name</span>
          <input type="text" name="first" placeholder="Jane" required />
        </label>
        <label className="field">
          <span>Last name</span>
          <input type="text" name="last" placeholder="Doe" required />
        </label>
      </div>
      <label className="field">
        <span>Work email</span>
        <input type="email" name="email" placeholder="jane@company.com" required />
      </label>
      <label className="field">
        <span>Company</span>
        <input type="text" name="company" placeholder="Company Inc." />
      </label>
      <label className="field">
        <span>How can we help?</span>
        <textarea
          name="message"
          rows={4}
          placeholder="Tell us a little about your team and what you're looking for."
          required
        />
      </label>
      <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
        Send message
      </button>
    </form>
  );
}
