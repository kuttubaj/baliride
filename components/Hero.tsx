"use client";

import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, ArrowDown } from "lucide-react";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 0.61, 0.36, 1] as const },
  }),
};

const trustBadges = [
  { label: "No Deposit", icon: "✓" },
  { label: "Same Day Delivery", icon: "✓" },
  { label: "Top Rated", icon: "★" },
];

const WHATSAPP_NUMBER = "6281234567890";

export default function Hero() {
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello BaliRide! I'm interested in renting a scooter in Bali. Could you help me choose the right bike?"
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  const handleBrowseFleet = () => {
    const el = document.querySelector("#fleet");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden"
      style={{
        paddingTop: "7rem",
        paddingBottom: "4rem",
        backgroundColor: "#ffffff",
      }}
    >
      <div className="container-main">
        <div
          className="grid lg:grid-cols-2 gap-12 items-center"
          style={{ minHeight: "calc(100vh - 7rem)" }}
        >
          {/* Left — Content */}
          <div
            className="flex flex-col gap-6 max-w-xl mx-auto lg:mx-0"
          >
            {/* Top label */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              <span
                className="badge badge-accent inline-flex"
                style={{ fontSize: "0.75rem" }}
              >
                ★ 4.9 &nbsp;·&nbsp; 500+ happy riders
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="text-heading"
              style={{
                fontSize: "clamp(2.5rem, 5vw, 3.75rem)",
                lineHeight: 1.1,
              }}
            >
              Premium Scooter
              <br />
              <span style={{ color: "#FFD54A" }}>Rental</span> in Bali
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.16}
              style={{
                fontSize: "1.125rem",
                color: "#666666",
                lineHeight: 1.65,
                maxWidth: "42ch",
              }}
            >
              Fast delivery to your hotel. Trusted service, clean bikes, and
              zero hassle. Explore Bali the way it was meant to be.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.22}
              className="flex flex-wrap gap-3"
            >
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBrowseFleet}
                className="accent-btn"
                style={{ fontSize: "1rem", padding: "0.875rem 2rem" }}
              >
                Browse Fleet
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleWhatsApp}
                className="ghost-btn"
                style={{ fontSize: "1rem", padding: "0.875rem 2rem" }}
              >
                <MessageCircle size={18} />
                WhatsApp Us
              </motion.button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.30}
              className="flex flex-wrap gap-4"
            >
              {trustBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-2"
                  style={{ fontSize: "0.875rem", color: "#444444" }}
                >
                  <CheckCircle2
                    size={16}
                    color="#FFD54A"
                    strokeWidth={2.5}
                    fill="none"
                  />
                  <span style={{ fontWeight: 500 }}>{badge.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Scooter Image (only on lg+) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 0.61, 0.36, 1] as const }}
            className="hidden lg:block relative"
          >
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                backgroundColor: "#f8f8f8",
                aspectRatio: "4/3",
                border: "1px solid #eaeaea",
              }}
            >
              <Image
                src="/pcx160.png"
                alt="Honda PCX 160 — Premium Scooter"
                fill
                style={{ objectFit: "contain", padding: "2.5rem" }}
                priority
                sizes="(max-width: 1024px) 0vw, 50vw"
              />

              {/* Floating price card */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute bottom-5 left-5 rounded-xl p-4"
                style={{
                  backgroundColor: "#ffffff",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
                  border: "1px solid #eaeaea",
                  minWidth: "170px",
                }}
              >
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "#666666",
                    fontWeight: 500,
                    marginBottom: "2px",
                  }}
                >
                  Starting from
                </div>
                <div
                  className="text-heading"
                  style={{ fontSize: "1.75rem", color: "#111111" }}
                >
                  $14
                  <span
                    style={{
                      fontSize: "0.9rem",
                      fontWeight: 500,
                      color: "#666666",
                    }}
                  >
                    /day
                  </span>
                </div>
              </motion.div>

              {/* Floating badge top-right */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.65, duration: 0.4 }}
                className="absolute top-5 right-5 badge badge-dark"
              >
                6 Models Available
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="flex flex-col items-center gap-2 mt-8 lg:mt-0"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            <ArrowDown size={20} color="#aaaaaa" />
          </motion.div>
          <span style={{ fontSize: "0.75rem", color: "#aaaaaa", fontWeight: 500 }}>
            Explore fleet
          </span>
        </motion.div>
      </div>
    </section>
  );
}
