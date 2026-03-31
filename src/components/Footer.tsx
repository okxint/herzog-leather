"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

const shopLinkKeys = [
  { key: "wallets", href: "/shop/wallets" },
  { key: "belts", href: "/shop/belts" },
  { key: "bags", href: "/shop/bags" },
];

const companyLinkKeys = [
  { key: "ourStory", href: "/our-story" },
  { key: "craftsmanship", href: "/craftsmanship" },
  { key: "sustainability", href: "/sustainability" },
  { key: "careers", href: "/careers" },
];

const supportLinkKeys = [
  { key: "shippingReturns", href: "/shipping-returns" },
  { key: "sizeGuide", href: "/size-guide" },
  { key: "careInstructions", href: "/care" },
  { key: "faq", href: "/faq" },
];

const connectLinks = [
  { name: "hello@herzog.de", href: "mailto:hello@herzog.de" },
  { name: "Instagram", href: "https://instagram.com/herzog" },
  { name: "LinkedIn", href: "https://linkedin.com/company/herzog" },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-hero-bg text-hero-fg">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-xl mb-1">
                {t("footer.newsletterTitle")}
              </h3>
              <p className="text-sm text-white/60">
                {t("footer.newsletterSubtitle")}
              </p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder={t("footer.emailPlaceholder")}
                className="w-full md:w-72 px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-primary-light"
              />
              <button className="px-6 py-3 bg-primary text-white text-sm font-medium tracking-wider uppercase hover:bg-primary-dark transition-colors whitespace-nowrap">
                {t("footer.subscribe")}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Links Grid */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <h4 className="text-xs font-medium tracking-[0.2em] uppercase text-primary-light mb-5">
              {t("nav.shop")}
            </h4>
            <ul className="space-y-3">
              {shopLinkKeys.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {t(`categories.${link.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-medium tracking-[0.2em] uppercase text-primary-light mb-5">
              {t("footer.company")}
            </h4>
            <ul className="space-y-3">
              {companyLinkKeys.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {t(`footer.${link.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-medium tracking-[0.2em] uppercase text-primary-light mb-5">
              {t("footer.customerService")}
            </h4>
            <ul className="space-y-3">
              {supportLinkKeys.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {t(`footer.${link.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-medium tracking-[0.2em] uppercase text-primary-light mb-5">
              {t("footer.connect")}
            </h4>
            <ul className="space-y-3">
              {connectLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; 2026 HERZOG. {t("footer.copyright")}
          </p>
          <div className="flex items-center gap-4 text-xs text-white/40">
            <span>Visa</span>
            <span className="w-px h-3 bg-white/20" />
            <span>Mastercard</span>
            <span className="w-px h-3 bg-white/20" />
            <span>PayPal</span>
            <span className="w-px h-3 bg-white/20" />
            <span>Klarna</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
