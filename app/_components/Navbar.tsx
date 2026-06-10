"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { mainNav } from "../_data";

function Wordmark({ className }: { className?: string }) {
  return (
    <span className={className ?? "nav-logo"}>
      Numio<span className="dot">.</span>
    </span>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">
          <div className="nav-left">
            <Link href="/" aria-label="Numio home">
              <Wordmark />
            </Link>
            <span className="line-vertical" />
            <nav className="nav-menu">
              {mainNav.map((item) => (
                <Link key={item.href} href={item.href} className="nav-link">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="nav-actions">
            <Link href="/contact" className="nav-link">
              Log in
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Get in touch
            </Link>
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <img src="/assets/menu-dark.svg" alt="" />
          </button>
        </div>
      </header>

      <div className={`nav-drawer${open ? " open" : ""}`}>
        <div className="nav-drawer-head">
          <Wordmark />
          <button
            type="button"
            className="drawer-close"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <img src="/assets/close.svg" alt="" />
          </button>
        </div>
        <nav className="drawer-list">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="drawer-actions">
          <Link
            href="/contact"
            className="btn btn-ghost"
            onClick={() => setOpen(false)}
          >
            Log in
          </Link>
          <Link
            href="/contact"
            className="btn btn-primary"
            onClick={() => setOpen(false)}
          >
            Get in touch
          </Link>
        </div>
      </div>
    </>
  );
}
