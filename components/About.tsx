"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const stats = [
  { value: "500+", label: "Happy Riders" },
  { value: "6", label: "Premium Models" },
  { value: "4.9★", label: "Average Rating" },
  { value: "3yr", label: "In Business" },
];

const highlights = [
  "Every bike is fully serviced before each rental",
  "All bikes are less than 3 years old",
  "24/7 WhatsApp support throughout your ride",
  "No deposit required — just bring your license",
];

export default function About() {
  return (
    <section
      id="about"
      className="section-padding"
      style={{ backgroundColor: "#111111", color: "#ffffff" }}
    >
      <div className="container-main">
        <div
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <p
              className="badge badge-accent mb-5 inline-flex"
              style={{ fontSize: "0.75rem" }}
            >
              Our Story
            </p>
            <h2
              className="text-heading mb-6"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                color: "#ffffff",
                lineHeight: 1.15,
              }}
            >
              Born in Bali.
              <br />
              Built for Riders.
            </h2>
            <p
              className="mb-5"
              style={{ color: "#aaaaaa", fontSize: "1rem", lineHeight: 1.75 }}
            >
              BaliRide started with one simple idea: make exploring Bali
              effortless. No tourist traps, no sketchy bikes, no paperwork
              nightmares. Just clean, reliable scooters delivered to your door.
            </p>
            <p
              className="mb-8"
              style={{ color: "#aaaaaa", fontSize: "1rem", lineHeight: 1.75 }}
            >
              We&apos;re a trusted local team passionate about giving every
              rider — whether you&apos;re surfing Uluwatu, temple-hopping in
              Ubud, or cruising Seminyak — the freedom to ride Bali on their
              own terms.
            </p>

            {/* Highlights */}
            <ul className="flex flex-col gap-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={17}
                    color="#FFD54A"
                    strokeWidth={2.5}
                    className="shrink-0 mt-0.5"
                  />
                  <span style={{ color: "#cccccc", fontSize: "0.9375rem" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right — Stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div
              className="grid grid-cols-2 gap-4"
              style={{ maxWidth: "400px" }}
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.45 }}
                  className="rounded-2xl p-6 flex flex-col gap-1"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <span
                    className="text-heading"
                    style={{
                      fontSize: "2rem",
                      color: "#FFD54A",
                      lineHeight: 1.1,
                    }}
                  >
                    {stat.value}
                  </span>
                  <span style={{ fontSize: "0.875rem", color: "#888888" }}>
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
