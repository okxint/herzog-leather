"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingBag, Menu, X, ChevronDown, Globe } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { useCart } from "@/components/CartProvider";
import CartSlideOver from "@/components/CartSlideOver";

const categoryKeys = [
  { key: "wallets", href: "/shop/wallets" },
  { key: "belts", href: "/shop/belts" },
  { key: "bags", href: "/shop/bags" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navTextColor = scrolled ? "text-foreground" : "text-white";
  const navBg = scrolled
    ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
    : "bg-transparent";

  const toggleLocale = () => {
    setLocale(locale === "en" ? "de" : "en");
  };

  return (
    <>
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1">
            <span
              className={`font-serif text-2xl font-semibold tracking-[0.15em] ${navTextColor}`}
            >
              HERZ
              <span className="text-primary-light">&#9670;</span>G
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {/* Shop Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
            >
              <button
                className={`flex items-center gap-1 text-sm font-medium tracking-wider uppercase ${navTextColor} hover:text-primary-light transition-colors`}
              >
                {t("nav.shop")}
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {shopOpen && (
                <div className="absolute top-full left-0 pt-2">
                  <div className="bg-white rounded shadow-lg border border-border py-2 min-w-[200px]">
                    {categoryKeys.map((cat) => (
                      <Link
                        key={cat.href}
                        href={cat.href}
                        className="block px-5 py-2.5 text-sm text-foreground hover:bg-card-hover hover:text-primary transition-colors"
                      >
                        {t(`categories.${cat.key}`)}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/our-story"
              className={`text-sm font-medium tracking-wider uppercase ${navTextColor} hover:text-primary-light transition-colors`}
            >
              {t("nav.ourStory")}
            </Link>
            <Link
              href="/craftsmanship"
              className={`text-sm font-medium tracking-wider uppercase ${navTextColor} hover:text-primary-light transition-colors`}
            >
              {t("nav.craftsmanship")}
            </Link>
            <Link
              href="/contact"
              className={`text-sm font-medium tracking-wider uppercase ${navTextColor} hover:text-primary-light transition-colors`}
            >
              {t("nav.contact")}
            </Link>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            {/* Language Toggle */}
            <button
              onClick={toggleLocale}
              className={`flex items-center gap-1 ${navTextColor} hover:text-primary-light transition-colors text-sm font-medium`}
              aria-label={t("common.language")}
            >
              <Globe className="h-4 w-4" />
              <span className="uppercase">{locale === "en" ? "EN" : "DE"}</span>
            </button>
            <button
              className={`${navTextColor} hover:text-primary-light transition-colors`}
              aria-label={t("nav.search")}
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIsCartOpen(true)}
              className={`relative ${navTextColor} hover:text-primary-light transition-colors`}
              aria-label={t("nav.cart")}
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-primary text-[10px] font-semibold text-white flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              className={`lg:hidden ${navTextColor} hover:text-primary-light transition-colors`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-border">
          <div className="px-6 py-6 space-y-4">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-muted mb-2">
                {t("nav.shop")}
              </p>
              {categoryKeys.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  className="block py-2 text-foreground hover:text-primary transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {t(`categories.${cat.key}`)}
                </Link>
              ))}
            </div>
            <div className="border-t border-border pt-4 space-y-3">
              <Link
                href="/our-story"
                className="block text-foreground hover:text-primary transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {t("nav.ourStory")}
              </Link>
              <Link
                href="/craftsmanship"
                className="block text-foreground hover:text-primary transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {t("nav.craftsmanship")}
              </Link>
              <Link
                href="/contact"
                className="block text-foreground hover:text-primary transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {t("nav.contact")}
              </Link>
            </div>
            {/* Mobile Language Toggle */}
            <div className="border-t border-border pt-4">
              <button
                onClick={toggleLocale}
                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
              >
                <Globe className="h-4 w-4" />
                <span>{locale === "en" ? "Deutsch" : "English"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>

    <CartSlideOver open={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
