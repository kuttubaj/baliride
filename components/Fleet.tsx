"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { bikes } from "@/data/bikes";
import { Bike, BikeCategory } from "@/types";
import BikeCard from "./BikeCard";

type FilterTab = "All" | BikeCategory;

const TABS: FilterTab[] = ["All", "Scooter", "Maxi Scooter", "Adventure"];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export default function Fleet({ onBook }: { onBook: (bike: Bike) => void }) {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");

  const filtered =
    activeTab === "All"
      ? bikes
      : bikes.filter((b) => b.category === activeTab);

  return (
    <section
      id="fleet"
      className="section-padding"
      style={{ backgroundColor: "#f8f8f8" }}
    >
      <div className="container-main">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p
            className="badge badge-outline mb-4 mx-auto inline-flex"
            style={{ fontSize: "0.75rem" }}
          >
            Our Fleet
          </p>
          <h2
            className="text-heading"
            style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)" }}
          >
            Choose Your Ride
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
            From city cruisers to off-road adventurers — every bike is
            maintained to the highest standard.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex justify-center flex-wrap gap-2 mb-10"
        >
          {TABS.map((tab) => (
            <motion.button
              key={tab}
              id={`filter-tab-${tab.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setActiveTab(tab)}
              whileTap={{ scale: 0.96 }}
              className="relative px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-200 border cursor-pointer"
              style={{
                backgroundColor:
                  activeTab === tab ? "#111111" : "#ffffff",
                color: activeTab === tab ? "#ffffff" : "#666666",
                borderColor: activeTab === tab ? "#111111" : "#eaeaea",
              }}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: "#111111", zIndex: -1 }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="grid gap-6"
            style={{
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
            }}
          >
            {filtered.map((bike) => (
              <BikeCard key={bike.id} bike={bike} onBook={onBook} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div
            className="text-center py-20"
            style={{ color: "#999", fontSize: "0.9375rem" }}
          >
            No bikes in this category yet.
          </div>
        )}
      </div>
    </section>
  );
}
