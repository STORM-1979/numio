import Link from "next/link";

const columns = [
  {
    label: "Platform",
    links: [
      { label: "Overview", href: "/" },
      { label: "Why Numio", href: "/#about" },
      { label: "Features", href: "/#features" },
    ],
  },
  {
    label: "Company",
    links: [
      { label: "Performance", href: "/#performance" },
      { label: "Reviews", href: "/#testimonials" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    label: "Get started",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Book a demo", href: "/contact" },
    ],
  },
];

const socials = [
  { icon: "social-instagram.svg", href: "https://instagram.com", label: "Instagram" },
  { icon: "social-linkedin.svg", href: "https://linkedin.com", label: "LinkedIn" },
  { icon: "social-facebook.svg", href: "https://facebook.com", label: "Facebook" },
  { icon: "social-x.svg", href: "https://x.com", label: "X" },
];

export default function Footer() {
  return (
    <footer className="section footer">
      <div className="container">
        <div className="footer-contain">
          <div className="footer-top">
            <div className="footer-left">
              <span className="nav-logo">
                Numio<span className="dot">.</span>
              </span>
              <p className="p-large">
                Take charge of your business finances today and unlock the
                momentum that comes with real clarity.
              </p>
            </div>
            <div className="footer-nav-contain">
              {columns.map((col) => (
                <div className="footer-nav-wrap" key={col.label}>
                  <div className="footer-nav-label">{col.label}</div>
                  <div className="footer-nav-list">
                    {col.links.map((l) => (
                      <Link key={l.label + l.href} href={l.href}>
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="footer-bottom">
            <div className="list-sosmed">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                >
                  <img src={`/assets/${s.icon}`} alt="" />
                </a>
              ))}
            </div>
            <div className="footer-copy">
              © 2026 Numio Inc. — Crafted by Paliy
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
