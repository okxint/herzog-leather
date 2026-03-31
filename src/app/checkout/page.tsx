"use client";

import { useState, useEffect, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartProvider";

const COUNTRIES = [
  "Germany",
  "Austria",
  "Switzerland",
  "Netherlands",
  "France",
];

function generateOrderNumber() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let id = "HRZ-";
  for (let i = 0; i < 8; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return id;
}

// Tiny confetti burst — purely decorative
function ConfettiDots() {
  const dots = Array.from({ length: 30 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((_, i) => {
        const x = Math.random() * 100;
        const delay = Math.random() * 0.4;
        const duration = 1.2 + Math.random() * 0.8;
        const size = 4 + Math.random() * 6;
        const colors = ["#D4A853", "#1A1613", "#8B6914", "#C9943E", "#E8C97A"];
        const color = colors[i % colors.length];
        return (
          <motion.div
            key={i}
            initial={{ opacity: 1, y: "40%", x: `${x}%`, scale: 0 }}
            animate={{
              opacity: [1, 1, 0],
              y: ["-10%", "-120%"],
              scale: [0, 1, 0.5],
              rotate: [0, Math.random() * 360],
            }}
            transition={{ duration, delay, ease: "easeOut" }}
            className="absolute"
            style={{
              width: size,
              height: size,
              borderRadius: Math.random() > 0.5 ? "50%" : "2px",
              backgroundColor: color,
            }}
          />
        );
      })}
    </div>
  );
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, cartTotal, clearCart, cartCount } = useCart();

  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">(
    "standard"
  );
  const [submitted, setSubmitted] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Redirect to shop if cart is empty (after hydration)
  useEffect(() => {
    if (mounted && cartCount === 0 && !submitted) {
      router.replace("/shop");
    }
  }, [mounted, cartCount, submitted, router]);

  const shippingCost = shippingMethod === "express" ? 9.95 : 0;
  const total = cartTotal + shippingCost;

  const requiredFields = [
    "email",
    "firstName",
    "lastName",
    "address",
    "city",
    "country",
    "postalCode",
  ];

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const newErrors: Record<string, boolean> = {};
    for (const field of requiredFields) {
      if (!data.get(field)?.toString().trim()) {
        newErrors[field] = true;
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setOrderNumber(generateOrderNumber());
    setSubmitted(true);
    clearCart();
  }

  // Don't render until hydrated
  if (!mounted) return null;

  const inputClass = (field: string) =>
    `w-full px-4 py-3 text-sm bg-white border ${
      errors[field] ? "border-red-400 ring-1 ring-red-300" : "border-border"
    } focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors`;

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Success Overlay */}
        <AnimatePresence>
          {submitted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", damping: 20 }}
                className="relative bg-white max-w-md w-full mx-6 p-10 text-center shadow-2xl"
              >
                <ConfettiDots />

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", damping: 12 }}
                >
                  <CheckCircle className="h-16 w-16 text-primary mx-auto mb-4" />
                </motion.div>

                <h2 className="font-serif text-2xl text-foreground mb-2">
                  Thank You!
                </h2>
                <p className="text-muted text-sm mb-1">
                  Your order has been placed successfully.
                </p>
                <p className="text-sm text-foreground font-medium mb-6">
                  Order #{orderNumber}
                </p>
                <p className="text-xs text-muted mb-8">
                  A confirmation email will be sent shortly.
                </p>

                <Link
                  href="/shop"
                  className="btn btn-primary px-10 py-3 text-sm inline-block"
                >
                  Back to Shop
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-10">
          Checkout
        </h1>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Left — Form */}
            <div className="lg:col-span-3 space-y-10">
              {/* Contact */}
              <section>
                <h2 className="font-serif text-lg text-foreground mb-4">
                  Contact Information
                </h2>
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  className={inputClass("email")}
                  onChange={() =>
                    setErrors((e) => ({ ...e, email: false }))
                  }
                />
                {errors.email && (
                  <p className="text-xs text-red-500 mt-1">
                    Email is required
                  </p>
                )}
              </section>

              {/* Shipping Address */}
              <section>
                <h2 className="font-serif text-lg text-foreground mb-4">
                  Shipping Address
                </h2>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <input
                        type="text"
                        name="firstName"
                        placeholder="First name"
                        className={inputClass("firstName")}
                        onChange={() =>
                          setErrors((e) => ({ ...e, firstName: false }))
                        }
                      />
                      {errors.firstName && (
                        <p className="text-xs text-red-500 mt-1">Required</p>
                      )}
                    </div>
                    <div>
                      <input
                        type="text"
                        name="lastName"
                        placeholder="Last name"
                        className={inputClass("lastName")}
                        onChange={() =>
                          setErrors((e) => ({ ...e, lastName: false }))
                        }
                      />
                      {errors.lastName && (
                        <p className="text-xs text-red-500 mt-1">Required</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <input
                      type="text"
                      name="address"
                      placeholder="Address"
                      className={inputClass("address")}
                      onChange={() =>
                        setErrors((e) => ({ ...e, address: false }))
                      }
                    />
                    {errors.address && (
                      <p className="text-xs text-red-500 mt-1">Required</p>
                    )}
                  </div>

                  <input
                    type="text"
                    name="apartment"
                    placeholder="Apartment, suite, etc. (optional)"
                    className={inputClass("apartment")}
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <input
                        type="text"
                        name="city"
                        placeholder="City"
                        className={inputClass("city")}
                        onChange={() =>
                          setErrors((e) => ({ ...e, city: false }))
                        }
                      />
                      {errors.city && (
                        <p className="text-xs text-red-500 mt-1">Required</p>
                      )}
                    </div>
                    <div>
                      <input
                        type="text"
                        name="postalCode"
                        placeholder="Postal code"
                        className={inputClass("postalCode")}
                        onChange={() =>
                          setErrors((e) => ({ ...e, postalCode: false }))
                        }
                      />
                      {errors.postalCode && (
                        <p className="text-xs text-red-500 mt-1">Required</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <select
                      name="country"
                      defaultValue="Germany"
                      className={inputClass("country")}
                      onChange={() =>
                        setErrors((e) => ({ ...e, country: false }))
                      }
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone (optional)"
                    className={inputClass("phone")}
                  />
                </div>
              </section>

              {/* Shipping Method */}
              <section>
                <h2 className="font-serif text-lg text-foreground mb-4">
                  Shipping Method
                </h2>
                <div className="space-y-3">
                  <label
                    className={`flex items-center justify-between p-4 border cursor-pointer transition-colors ${
                      shippingMethod === "standard"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-muted"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        value="standard"
                        checked={shippingMethod === "standard"}
                        onChange={() => setShippingMethod("standard")}
                        className="accent-primary"
                      />
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          Standard Shipping
                        </p>
                        <p className="text-xs text-muted">3-5 business days</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      Free
                    </span>
                  </label>

                  <label
                    className={`flex items-center justify-between p-4 border cursor-pointer transition-colors ${
                      shippingMethod === "express"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-muted"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        value="express"
                        checked={shippingMethod === "express"}
                        onChange={() => setShippingMethod("express")}
                        className="accent-primary"
                      />
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          Express Shipping
                        </p>
                        <p className="text-xs text-muted">1-2 business days</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      &euro;9.95
                    </span>
                  </label>
                </div>
              </section>
            </div>

            {/* Right — Order Summary */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border p-6 lg:sticky lg:top-28">
                <h2 className="font-serif text-lg text-foreground mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-4">
                      <div className="relative h-16 w-16 shrink-0 bg-card-hover overflow-hidden">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                        {item.quantity > 1 && (
                          <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-foreground text-white text-[10px] font-semibold flex items-center justify-center">
                            {item.quantity}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-muted">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="text-sm font-medium text-foreground whitespace-nowrap">
                        &euro;{(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Subtotal</span>
                    <span className="text-foreground">
                      &euro;{cartTotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Shipping</span>
                    <span className="text-foreground">
                      {shippingCost === 0
                        ? "Free"
                        : `\u20AC${shippingCost.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-semibold pt-2 border-t border-border">
                    <span className="text-foreground">Total</span>
                    <span className="text-foreground">
                      &euro;{total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-full py-4 text-sm mt-6"
                >
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
