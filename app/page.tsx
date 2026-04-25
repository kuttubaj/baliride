"use client";

import { useState, useCallback } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Fleet from "@/components/Fleet";
import Pricing from "@/components/Pricing";
import About from "@/components/About";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import { Bike } from "@/types";

export default function HomePage() {
  const [selectedBike, setSelectedBike] = useState<Bike | null>(null);

  const handleBook = useCallback((bike: Bike) => {
    setSelectedBike(bike);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedBike(null);
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Fleet onBook={handleBook} />
        <Pricing />
        <About />
      </main>
      <Footer />
      <BookingModal bike={selectedBike} onClose={handleCloseModal} />
      <WhatsAppFAB />
    </>
  );
}
