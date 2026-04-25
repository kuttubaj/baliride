"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Bike } from "@/types";
import { CheckCircle2, Zap } from "lucide-react";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 0.61, 0.36, 1] as const },
  },
};

interface Props {
  bike: Bike;
  onBook: (bike: Bike) => void;
}

export default function BikeCard({ bike, onBook }: Props) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -4, transition: { duration: 0.22 } }}
      className="flex flex-col rounded-2xl overflow-hidden bg-white"
      style={{
        border: "1px solid #eaeaea",
        boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.05)",
        transition: "box-shadow 0.22s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 4px 24px rgba(0,0,0,0.10)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.05)";
      }}
    >
      {/* Image area */}
      <div
        className="relative overflow-hidden"
        style={{
          backgroundColor: "#f8f8f8",
          aspectRatio: "16/9",
          borderBottom: "1px solid #eaeaea",
        }}
      >
        <Image
          src={bike.image}
          alt={`${bike.brand} ${bike.model}`}
          fill
          style={{ objectFit: "contain", padding: "1.5rem" }}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Category badge top-left */}
        <div className="absolute top-3 left-3">
          <span className="badge badge-outline" style={{ backgroundColor: "white", fontSize: "0.6875rem" }}>
            {bike.category}
          </span>
        </div>

        {/* Popular badge top-right */}
        {bike.badge && (
          <div className="absolute top-3 right-3">
            <span className="badge badge-accent" style={{ fontSize: "0.6875rem" }}>
              {bike.badge}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-4">
        {/* Brand & Model */}
        <div>
          <p
            style={{
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "#888888",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              marginBottom: "4px",
            }}
          >
            {bike.brand}
          </p>
          <h3
            className="text-heading"
            style={{ fontSize: "1.25rem", lineHeight: 1.2 }}
          >
            {bike.model}
          </h3>
          <div
            className="flex items-center gap-1 mt-1"
            style={{ fontSize: "0.8125rem", color: "#888888", fontWeight: 500 }}
          >
            <Zap size={12} strokeWidth={2.5} />
            {bike.cc}cc engine
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-2">
          {bike.features.map((f) => (
            <span
              key={f}
              className="flex items-center gap-1.5"
              style={{
                fontSize: "0.75rem",
                color: "#555555",
                fontWeight: 500,
                backgroundColor: "#f5f5f5",
                padding: "0.25rem 0.65rem",
                borderRadius: "100px",
              }}
            >
              <CheckCircle2 size={11} color="#FFD54A" strokeWidth={2.5} />
              {f}
            </span>
          ))}
        </div>

        {/* Price + Book */}
        <div
          className="flex items-center justify-between pt-2 mt-auto"
          style={{ borderTop: "1px solid #eaeaea" }}
        >
          <div>
            <span
              className="text-heading"
              style={{ fontSize: "1.625rem", letterSpacing: "-0.02em" }}
            >
              ${bike.pricePerDay}
            </span>
            <span style={{ fontSize: "0.8125rem", color: "#888888", fontWeight: 500 }}>
              /day
            </span>
          </div>
          <motion.button
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onBook(bike)}
            id={`book-${bike.id}`}
            className="accent-btn"
            style={{ fontSize: "0.875rem", padding: "0.625rem 1.25rem" }}
          >
            Book
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
