"use client";

import { ArrowDown, Eye } from "lucide-react";
import { motion } from "framer-motion";

export function Header() {
  const scrollToConfigurator = () => {
    document.getElementById("configurator")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="relative z-20 px-4 pt-5 sm:px-6 lg:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-line bg-surface/70 px-4 py-3 shadow-glass backdrop-blur-glass">
        <a href="#" className="flex items-center gap-3" aria-label="Monis home">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-accent/40 bg-accent/15 font-serif text-lg text-accent-soft">
            M
          </span>
          <span>
            <span className="block font-serif text-xl leading-none text-text-main">Monis</span>
            <span className="block text-[0.62rem] uppercase tracking-[0.22em] text-text-muted">
              Workspace rentals for Bali creators
            </span>
          </span>
        </a>
        <div className="hidden items-center gap-2 md:flex">
          <button className="icon-button" onClick={scrollToConfigurator} aria-label="View setup">
            <Eye size={17} />
            <span>View setup</span>
          </button>
          <button className="primary-button" onClick={scrollToConfigurator}>
            Start designing
            <ArrowDown size={16} />
          </button>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl gap-8 px-1 pb-8 pt-14 md:grid-cols-[1.08fr_0.92fr] md:items-end md:pb-12 md:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="eyebrow">Design your Bali work ritual</p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-[0.95] text-text-main sm:text-7xl lg:text-8xl">
            Design your dream workspace
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-text-muted sm:text-lg">
            Compose a warm, cinematic work setup with premium desks, ergonomic seats,
            creator displays, and quiet accessories. Rent the finished scene for your
            next Bali chapter.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="primary-button h-12 px-6" onClick={scrollToConfigurator}>
              Start designing
              <ArrowDown size={17} />
            </button>
            <button className="secondary-button h-12 px-6" onClick={scrollToConfigurator}>
              <Eye size={17} />
              View setup
            </button>
          </div>
        </motion.div>

        <motion.div
          className="hero-mini-stage"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
          aria-hidden="true"
        >
          <div className="hero-window" />
          <div className="hero-desk" />
          <div className="hero-chair" />
          <div className="hero-monitor" />
          <div className="hero-lamp" />
        </motion.div>
      </section>
    </header>
  );
}
