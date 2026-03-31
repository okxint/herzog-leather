"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartProvider";

interface CartSlideOverProps {
  open: boolean;
  onClose: () => void;
}

export default function CartSlideOver({ open, onClose }: CartSlideOverProps) {
  const { items, updateQuantity, removeFromCart, cartCount, cartTotal } =
    useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key="panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-md bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <h2 className="font-serif text-xl text-foreground">
                Shopping Cart
                {cartCount > 0 && (
                  <span className="ml-2 text-sm font-sans text-muted">
                    ({cartCount} {cartCount === 1 ? "item" : "items"})
                  </span>
                )}
              </h2>
              <button
                onClick={onClose}
                className="p-1 text-muted hover:text-foreground transition-colors"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
                <ShoppingBag className="h-16 w-16 text-border mb-4" />
                <p className="font-serif text-lg text-foreground mb-2">
                  Your cart is empty
                </p>
                <p className="text-sm text-muted mb-6">
                  Discover our handcrafted leather goods
                </p>
                <button
                  onClick={onClose}
                  className="btn btn-primary px-8 py-3 text-sm"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.div
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex gap-4 border-b border-border pb-4"
                      >
                        {/* Image */}
                        <div className="relative h-20 w-20 shrink-0 bg-card-hover overflow-hidden">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-foreground truncate">
                            {item.product.name}
                          </h3>
                          <p className="text-xs text-muted mt-0.5">
                            {item.product.color}
                          </p>
                          <p className="text-sm font-semibold text-foreground mt-1">
                            &euro;{item.product.price}
                          </p>

                          <div className="flex items-center justify-between mt-2">
                            {/* Quantity controls */}
                            <div className="flex items-center border border-border">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity - 1
                                  )
                                }
                                disabled={item.quantity <= 1}
                                className="p-1.5 hover:bg-card-hover transition-colors disabled:opacity-40"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-8 text-center text-xs font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity + 1
                                  )
                                }
                                className="p-1.5 hover:bg-card-hover transition-colors"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            {/* Remove */}
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="p-1.5 text-muted hover:text-red-500 transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Footer */}
                <div className="border-t border-border px-6 py-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted">Subtotal</span>
                    <span className="text-lg font-semibold text-foreground">
                      &euro;{cartTotal.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-xs text-muted">
                    Free shipping on orders over &euro;75
                  </p>
                  <Link
                    href="/checkout"
                    onClick={onClose}
                    className="btn btn-primary w-full py-3.5 text-sm text-center block"
                  >
                    Proceed to Checkout
                  </Link>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
