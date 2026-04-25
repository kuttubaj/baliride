"use client";

import { Zap, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "6281234567890";

// Custom SVG icons for social media (lucide-react v1 removed brand icons)
function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}

function TelegramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.2 5L2 12.5l7 1M21.2 5l-4.3 15-7.9-5.5M21.2 5L9 13.5m0 0v5l3.5-3.2"/>
    </svg>
  );
}

const navLinks = [
  { label: "Fleet", href: "#fleet" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    id: "instagram",
    label: "Instagram",
    Icon: InstagramIcon,
    href: "https://instagram.com/baliride",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    Icon: MessageCircle,
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    color: "#25D366",
  },
  {
    id: "telegram",
    label: "Telegram",
    Icon: TelegramIcon,
    href: "https://t.me/baliride",
    color: "#2AABEE",
  },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      style={{
        backgroundColor: "#111111",
        borderTop: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div className="container-main" style={{ paddingTop: "3.5rem", paddingBottom: "3.5rem" }}>
        <div
          className="grid gap-10"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}
        >
          {/* Brand */}
          <div>
            <a
              href="#"
              className="flex items-center gap-2 no-underline mb-4"
              style={{ textDecoration: "none" }}
            >
              <div
                className="flex items-center justify-center rounded-lg"
                style={{
                  width: "32px",
                  height: "32px",
                  backgroundColor: "#FFD54A",
                }}
              >
                <Zap size={18} strokeWidth={2.5} color="#111111" />
              </div>
              <span
                className="text-heading"
                style={{
                  fontSize: "1.25rem",
                  letterSpacing: "-0.03em",
                  color: "#ffffff",
                }}
              >
                BaliRide
              </span>
            </a>
            <p
              style={{
                color: "#888888",
                fontSize: "0.9rem",
                lineHeight: 1.7,
                maxWidth: "26ch",
              }}
            >
              Premium scooter rental in Bali. Trusted by 500+ riders. Ride
              freely.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p
              style={{
                color: "#ffffff",
                fontWeight: 700,
                fontSize: "0.875rem",
                marginBottom: "1rem",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Quick Links
            </p>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="bg-transparent border-none cursor-pointer transition-colors"
                    style={{
                      color: "#888888",
                      fontSize: "0.9375rem",
                      padding: 0,
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "#ffffff";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "#888888";
                    }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p
              style={{
                color: "#ffffff",
                fontWeight: 700,
                fontSize: "0.875rem",
                marginBottom: "1rem",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Contact
            </p>
            <ul className="flex flex-col gap-2.5">
              <li
                style={{ color: "#888888", fontSize: "0.9375rem" }}
              >
                Bali, Indonesia
              </li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#888888", fontSize: "0.9375rem", textDecoration: "none" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "#ffffff";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "#888888";
                  }}
                >
                  +62 812 3456 7890
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@baliride.com"
                  style={{ color: "#888888", fontSize: "0.9375rem", textDecoration: "none" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "#ffffff";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "#888888";
                  }}
                >
                  hello@baliride.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <p
              style={{
                color: "#ffffff",
                fontWeight: 700,
                fontSize: "0.875rem",
                marginBottom: "1rem",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Follow Us
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex items-center justify-center rounded-xl transition-all duration-200"
                  style={{
                    width: "40px",
                    height: "40px",
                    backgroundColor: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#888888",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      social.color || "rgba(255,255,255,0.18)";
                    (e.currentTarget as HTMLElement).style.color = "#ffffff";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      "rgba(255,255,255,0.08)";
                    (e.currentTarget as HTMLElement).style.color = "#888888";
                    (e.currentTarget as HTMLElement).style.transform = "none";
                  }}
                >
                  <social.Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-10 pt-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <p style={{ color: "#555555", fontSize: "0.8125rem" }}>
            © {new Date().getFullYear()} BaliRide. All rights reserved.
          </p>
          <p style={{ color: "#555555", fontSize: "0.8125rem" }}>
            Made with ♥ in Bali
          </p>
        </div>
      </div>
    </footer>
  );
}
