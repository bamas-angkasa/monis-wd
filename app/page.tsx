"use client";

import { useState } from "react";
import { CheckoutModal } from "@/components/CheckoutModal";
import { ConfiguratorStage } from "@/components/ConfiguratorStage";
import { CategoryDock } from "@/components/CategoryDock";
import { Header } from "@/components/Header";
import { RoomSelector } from "@/components/RoomSelector";
import { SetupSummary } from "@/components/SetupSummary";

export default function Home() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-background text-text-main">
      <div className="site-ambient" aria-hidden="true" />
      <Header />

      <section id="configurator" className="relative z-10 px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[210px_minmax(0,1fr)_300px] lg:items-start">
          <RoomSelector />
          <div className="grid gap-5">
            <ConfiguratorStage />
            <CategoryDock />
          </div>
          <SetupSummary onCheckout={() => setCheckoutOpen(true)} />
        </div>
      </section>

      <div className="mobile-rent-bar">
        <button type="button" className="primary-button w-full justify-center py-4" onClick={() => setCheckoutOpen(true)}>
          Rent this setup
        </button>
      </div>

      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </main>
  );
}
