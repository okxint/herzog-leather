"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag, Check } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/components/CartProvider";

const badgeStyles: Record<string, string> = {
  NEW: "bg-primary text-white",
  BESTSELLER: "bg-hero-bg text-white",
  LIMITED: "bg-secondary-dark text-white",
  ATELIER: "bg-transparent border border-primary text-primary",
};

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group"
    >
      <Link href={`/product/${product.id}`} className="block">
        <div className="card overflow-hidden">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-card-hover">
            <Image
              src={product.image}
              alt={product.name}
              fill
              unoptimized
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Badge */}
            {product.badge && (
              <span
                className={`absolute top-3 left-3 px-3 py-1 text-[10px] font-semibold tracking-wider uppercase ${badgeStyles[product.badge]}`}
              >
                {product.badge}
              </span>
            )}

            {/* Quick Add — slides up on hover */}
            <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <button
                className={`w-full flex items-center justify-center gap-2 py-3 backdrop-blur-sm text-white text-sm font-medium tracking-wider uppercase transition-colors ${
                  added
                    ? "bg-green-600/90 hover:bg-green-600"
                    : "bg-hero-bg/90 hover:bg-hero-bg"
                }`}
                onClick={handleAdd}
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Add to Cart
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="p-4">
            <h3 className="text-sm font-medium text-foreground mb-1">
              {product.name}
            </h3>
            {product.edition && (
              <p className="text-[11px] italic text-primary/80 mb-1">
                {product.edition}
              </p>
            )}
            <p className="text-xs text-muted mb-2">{product.color}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-foreground">
                  &euro;{product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-muted line-through">
                    &euro;{product.originalPrice}
                  </span>
                )}
              </div>
              <span className="text-xs text-muted">
                &#9733; {product.rating} ({product.reviews})
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
