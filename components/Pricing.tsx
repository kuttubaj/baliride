"use client";

import { motion } from "framer-motion";
import { TrendingDown, Truck, HeartHandshake } from "lucide-react";

const benefits = [
  {
    id: "rates",
    icon: TrendingDown,
    title: "Best Daily Rates",
    description:
      "Transparent pricing with no hidden fees. What you see is what you pay — starting from just $14/day.",
  },
  {
    id: "delivery",
    icon: Truck,
    title: "Fast Island Delivery",
    description:
      "We deliver directly to your hotel, villa, or airport. Same-day delivery available across all of Bali.",
  },
  {
    id: "support",
    icon: HeartHandshake,
    title: "Reliable 24/7 Support",
    description:
      "Our team is always one WhatsApp message away. Roadside assistance, guidance — we've got you covered.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 0.61, 0.36, 1] as const },
  },
};

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="section-padding"
      style={{ backgroundColor: "#ffffff" }}
    >
      <div className="container-main">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p
            className="badge badge-outline mb-4 mx-auto inline-flex"
            style={{ fontSize: "0.75rem" }}
          >
            Why BaliRide
          </p>
          <h2
            className="text-heading"
            style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)" }}
          >
            Ride Without the Hassle
          </h2>
          <p
            className="mt-3 mx-auto"
            style={{
              color: "#666666",
              maxWidth: "42ch",
              fontSize: "1rem",
              lineHeight: 1.65,
            }}
          >
            We handle everything — so you can focus on exploring Bali.
          </p>
        </motion.div>

        {/* Benefits grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid gap-6"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
          }}
        >
          {benefits.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              whileHover={{ y: -4, transition: { duration: 0.22 } }}
              className="rounded-2xl p-7"
              style={{
                border: "1px solid #eaeaea",
                backgroundColor: "#ffffff",
                boxShadow: "0 1px 3px rgba(0,0,0,0.05), 0 4px 16px rgba(0,0,0,0.04)",
                transition: "box-shadow 0.22s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 4px 24px rgba(0,0,0,0.09)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 1px 3px rgba(0,0,0,0.05), 0 4px 16px rgba(0,0,0,0.04)";
              }}
            >
              <div
                className="flex items-center justify-center rounded-xl mb-5"
                style={{
                  width: "48px",
                  height: "48px",
                  backgroundColor: "#fffbeb",
                  border: "1px solid #ffe566",
                }}
              >
                <item.icon size={22} color="#7a5c00" strokeWidth={1.75} />
              </div>
              <h3
                className="text-heading mb-3"
                style={{ fontSize: "1.125rem" }}
              >
                {item.title}
              </h3>
              <p style={{ color: "#666666", fontSize: "0.9375rem", lineHeight: 1.65 }}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
