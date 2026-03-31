"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const { t } = useLanguage();

  return (
    <section className="bg-secondary py-20 lg:py-24">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <div className="divider-gold mx-auto mb-6" />
        <h2 className="font-serif text-3xl lg:text-4xl text-white mb-4">
          {t("footer.newsletterTitle")}
        </h2>
        <p className="text-white/70 mb-10 max-w-md mx-auto">
          {t("footer.newsletterSubtitle")}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("footer.emailPlaceholder")}
            className="flex-1 px-4 py-3.5 bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-primary-light"
          />
          <button className="btn bg-primary text-white hover:bg-primary-dark px-6">
            <Send className="h-4 w-4" />
            {t("footer.subscribe")}
          </button>
        </div>

        <p className="text-xs text-white/40 mt-4">
          {t("footer.privacy")}
        </p>
      </div>
    </section>
  );
}
