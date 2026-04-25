"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "6281234567890";

export default function WhatsAppFAB() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    const message = encodeURIComponent(
      "Hello BaliRide! I'd like to know more about your scooter rentals in Bali 🏍️"
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleClick}
          aria-label="Chat on WhatsApp"
          className="fixed bottom-6 right-6 z-20 flex items-center gap-2.5 rounded-2xl px-4 py-3.5 font-semibold cursor-pointer border-none"
          style={{
            backgroundColor: "#25D366",
            color: "#ffffff",
            boxShadow: "0 4px 20px rgba(37,211,102,0.35)",
            fontSize: "0.875rem",
          }}
        >
          <MessageCircle size={20} strokeWidth={2} />
          <span className="hidden sm:inline">WhatsApp</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
