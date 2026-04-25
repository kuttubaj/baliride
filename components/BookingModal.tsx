"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, MessageCircle, Calendar } from "lucide-react";
import { Bike } from "@/types";
import { extras, WHATSAPP_NUMBER } from "@/data/extras";

interface Props {
  bike: Bike | null;
  onClose: () => void;
}

function getDays(start: string, end: string): number {
  if (!start || !end) return 0;
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  if (e <= s) return 0;
  return Math.ceil((e - s) / (1000 * 60 * 60 * 24));
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getTodayStr(): string {
  return new Date().toISOString().split("T")[0];
}

export default function BookingModal({ bike, onClose }: Props) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);

  // Reset on open
  useEffect(() => {
    if (bike) {
      setStartDate("");
      setEndDate("");
      setSelectedExtras([]);
    }
  }, [bike]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (bike) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [bike]);

  const toggleExtra = useCallback((id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  }, []);

  const days = getDays(startDate, endDate);
  const isValid = days > 0;

  const bikeTotal = bike ? days * bike.pricePerDay : 0;
  const extrasTotal = selectedExtras.reduce((sum, extraId) => {
    const extra = extras.find((e) => e.id === extraId);
    if (!extra) return sum;
    return sum + (extra.type === "daily" ? extra.price * days : extra.price);
  }, 0);
  const grandTotal = bikeTotal + extrasTotal;

  const selectedExtraNames = selectedExtras.map(
    (id) => extras.find((e) => e.id === id)?.label ?? ""
  );

  const handleConfirm = () => {
    if (!bike || !isValid) return;
    const message = `Hello BaliRide! 🏍️

I'd like to make a booking:

🚀 *Bike:* ${bike.brand} ${bike.model}
📅 *Dates:* ${formatDate(startDate)} → ${formatDate(endDate)}
📆 *Duration:* ${days} day${days > 1 ? "s" : ""}
${
  selectedExtraNames.length > 0
    ? `✅ *Extras:* ${selectedExtraNames.join(", ")}`
    : ""
}

💰 *Total: $${grandTotal}*

Please confirm availability. Thank you!`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  if (!bike) return null;

  return (
    <AnimatePresence>
      {bike && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overlay-backdrop"
            onClick={onClose}
          />

          {/* Modal — desktop centered horizontally, spaced from top */}
          <motion.div
            initial={{ opacity: 0, x: "-50%", y: 40, scale: 0.97 }}
            animate={{ opacity: 1, x: "-50%", y: 0, scale: 1 }}
            exit={{ opacity: 0, x: "-50%", y: 40, scale: 0.97 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="fixed z-50 bg-white overflow-hidden"
            style={{
              left: "50%",
              top: "5vh",
              width: "min(640px, calc(100vw - 2rem))",
              maxHeight: "90vh",
              borderRadius: "1.25rem",
              boxShadow: "0 8px 40px rgba(0,0,0,0.16)",
              display: "flex",
              flexDirection: "column",
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`Book ${bike.brand} ${bike.model}`}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 py-4 shrink-0"
              style={{ borderBottom: "1px solid #eaeaea" }}
            >
              <h2
                className="text-heading"
                style={{ fontSize: "1.125rem", letterSpacing: "-0.01em" }}
              >
                Book {bike.brand} {bike.model}
              </h2>
              <button
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center rounded-xl transition-colors"
                style={{ backgroundColor: "#f5f5f5", border: "none", cursor: "pointer" }}
                aria-label="Close booking modal"
              >
                <X size={17} color="#111111" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto flex-1" style={{ padding: "1.5rem" }}>
              {/* Bike summary */}
              <div
                className="flex gap-4 rounded-xl p-4 mb-5"
                style={{
                  backgroundColor: "#f8f8f8",
                  border: "1px solid #eaeaea",
                }}
              >
                <div
                  className="relative rounded-xl overflow-hidden shrink-0"
                  style={{
                    width: "90px",
                    height: "66px",
                    backgroundColor: "#eeeeee",
                  }}
                >
                  <Image
                    src={bike.image}
                    alt={`${bike.brand} ${bike.model}`}
                    fill
                    style={{ objectFit: "contain", padding: "8px" }}
                    sizes="90px"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <p
                    style={{
                      fontSize: "0.75rem",
                      color: "#888888",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {bike.brand}
                  </p>
                  <p
                    className="text-heading"
                    style={{ fontSize: "1.125rem" }}
                  >
                    {bike.model}
                  </p>
                  <p style={{ fontSize: "0.875rem", color: "#666666" }}>
                    <strong style={{ color: "#111111" }}>${bike.pricePerDay}</strong>/day
                    &nbsp;·&nbsp; {bike.cc}cc
                  </p>
                </div>
              </div>

              {/* Date inputs */}
              <div className="grid gap-4 mb-5" style={{ gridTemplateColumns: "1fr 1fr" }}>
                <div>
                  <label
                    htmlFor="modal-start-date"
                    className="block mb-1.5"
                    style={{ fontSize: "0.8125rem", fontWeight: 600, color: "#444" }}
                  >
                    <span className="flex items-center gap-1.5">
                      <Calendar size={13} /> Start Date
                    </span>
                  </label>
                  <input
                    id="modal-start-date"
                    type="date"
                    className="input-field"
                    min={getTodayStr()}
                    value={startDate}
                    onChange={(e) => {
                      setStartDate(e.target.value);
                      if (endDate && e.target.value >= endDate) setEndDate("");
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-end-date"
                    className="block mb-1.5"
                    style={{ fontSize: "0.8125rem", fontWeight: 600, color: "#444" }}
                  >
                    <span className="flex items-center gap-1.5">
                      <Calendar size={13} /> End Date
                    </span>
                  </label>
                  <input
                    id="modal-end-date"
                    type="date"
                    className="input-field"
                    min={startDate || getTodayStr()}
                    value={endDate}
                    disabled={!startDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
              </div>

              {/* Duration indicator */}
              {days > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 rounded-lg px-4 py-2.5 mb-5"
                  style={{ backgroundColor: "#fffbeb", border: "1px solid #FFD54A" }}
                >
                  <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "#7a5c00" }}>
                    {days} day{days > 1 ? "s" : ""} selected
                    &nbsp;·&nbsp; Bike: ${bikeTotal}
                  </span>
                </motion.div>
              )}

              {/* Extras */}
              <div className="mb-5">
                <p
                  className="mb-3"
                  style={{ fontSize: "0.875rem", fontWeight: 700, color: "#111" }}
                >
                  Add Extras
                </p>
                <div className="flex flex-col gap-2">
                  {extras.map((extra) => {
                    const checked = selectedExtras.includes(extra.id);
                    const priceLabel =
                      extra.type === "daily"
                        ? `+$${extra.price}/day`
                        : `+$${extra.price} fixed`;
                    return (
                      <label
                        key={extra.id}
                        htmlFor={`extra-${extra.id}`}
                        className="flex items-center justify-between rounded-xl px-4 py-3 cursor-pointer transition-colors"
                        style={{
                          backgroundColor: checked ? "#fffbeb" : "#f8f8f8",
                          border: `1.5px solid ${checked ? "#FFD54A" : "#eaeaea"}`,
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            id={`extra-${extra.id}`}
                            checked={checked}
                            onChange={() => toggleExtra(extra.id)}
                            className="sr-only"
                          />
                          <div
                            className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors"
                            style={{
                              backgroundColor: checked ? "#FFD54A" : "#ffffff",
                              border: `1.5px solid ${checked ? "#FFD54A" : "#cccccc"}`,
                            }}
                          >
                            {checked && (
                              <svg
                                width="10"
                                height="8"
                                viewBox="0 0 10 8"
                                fill="none"
                              >
                                <path
                                  d="M1 4L3.5 6.5L9 1"
                                  stroke="#111111"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </div>
                          <span style={{ fontSize: "0.875rem", fontWeight: 500, color: "#333" }}>
                            {extra.label}
                          </span>
                        </div>
                        <span
                          style={{
                            fontSize: "0.8125rem",
                            fontWeight: 600,
                            color: checked ? "#7a5c00" : "#666666",
                          }}
                        >
                          {priceLabel}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Price breakdown */}
              {isValid && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-xl p-4"
                  style={{ backgroundColor: "#111111", color: "#ffffff" }}
                >
                  <p
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      color: "#888888",
                      marginBottom: "12px",
                    }}
                  >
                    Price Breakdown
                  </p>
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between">
                      <span style={{ fontSize: "0.875rem", color: "#cccccc" }}>
                        {bike.brand} {bike.model} × {days}d
                      </span>
                      <span style={{ fontSize: "0.875rem", fontWeight: 600 }}>
                        ${bikeTotal}
                      </span>
                    </div>
                    {selectedExtras.map((id) => {
                      const extra = extras.find((e) => e.id === id);
                      if (!extra) return null;
                      const cost =
                        extra.type === "daily"
                          ? extra.price * days
                          : extra.price;
                      return (
                        <div key={id} className="flex justify-between">
                          <span style={{ fontSize: "0.875rem", color: "#cccccc" }}>
                            {extra.label}
                            {extra.type === "daily" ? ` × ${days}d` : " (fixed)"}
                          </span>
                          <span style={{ fontSize: "0.875rem", fontWeight: 600 }}>
                            ${cost}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <div
                    className="flex justify-between items-center mt-4 pt-3"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
                  >
                    <span style={{ fontWeight: 700, fontSize: "1rem" }}>Total</span>
                    <span
                      className="text-heading"
                      style={{ fontSize: "1.625rem", color: "#FFD54A" }}
                    >
                      ${grandTotal}
                    </span>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Footer CTA */}
            <div
              className="px-6 py-4 shrink-0"
              style={{ borderTop: "1px solid #eaeaea" }}
            >
              <motion.button
                whileHover={isValid ? { scale: 1.02, y: -1 } : {}}
                whileTap={isValid ? { scale: 0.98 } : {}}
                onClick={handleConfirm}
                disabled={!isValid}
                className="accent-btn w-full justify-center"
                style={{
                  width: "100%",
                  padding: "0.9rem 1.5rem",
                  fontSize: "1rem",
                }}
              >
                <MessageCircle size={18} />
                {isValid
                  ? `Confirm via WhatsApp — $${grandTotal}`
                  : "Select dates to continue"}
              </motion.button>
              {!isValid && (
                <p
                  className="text-center mt-2"
                  style={{ fontSize: "0.8125rem", color: "#aaa" }}
                >
                  Choose your start and end date to see total
                </p>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
