"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function Hero() {
  const { t } = useLanguage();

  // Split title on newline for the <br /> rendering
  const titleParts = t("hero.title").split("\n");

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-hero-bg grain-overlay overflow-hidden">
      {/* Subtle leather texture pattern via CSS */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 20% 50%, rgba(212,168,83,0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 50%, rgba(107,68,35,0.1) 0%, transparent 50%),
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 2px,
              rgba(255,255,255,0.02) 2px,
              rgba(255,255,255,0.02) 4px
            )
          `,
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="divider-gold mx-auto mb-8" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-hero-fg leading-tight mb-6"
        >
          {titleParts.map((part, i) => (
            <span key={i}>
              {part}
              {i < titleParts.length - 1 && <br />}
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-lg md:text-xl text-white/60 max-w-xl mx-auto mb-10"
        >
          {t("hero.subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <Link
            href="/shop"
            className="btn border border-primary-light text-primary-light hover:bg-primary-light hover:text-hero-bg"
          >
            {t("hero.cta")}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/craftsmanship"
            className="text-sm font-medium tracking-wider uppercase text-white/50 hover:text-white transition-colors"
          >
            {t("hero.ctaSecondary")}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
