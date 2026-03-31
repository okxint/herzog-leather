"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  Star,
  Check,
  Minus,
  Plus,
  Truck,
  RotateCcw,
  ShoppingBag,
} from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/components/CartProvider";
import {
  getProductById,
  getProductsByCategory,
  getCategoryBySlug,
} from "@/lib/products";

const badgeStyles: Record<string, string> = {
  NEW: "bg-primary text-white",
  BESTSELLER: "bg-hero-bg text-white",
  LIMITED: "bg-secondary-dark text-white",
  ATELIER: "bg-transparent border border-primary text-primary",
};

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const product = getProductById(id);

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  if (!product) {
    notFound();
  }

  const category = getCategoryBySlug(product.category);
  const categoryName = category?.name ?? product.category;
  const relatedProducts = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8 lg:py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted mb-10 flex-wrap">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/shop" className="hover:text-primary transition-colors">
            Shop
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            href={`/shop/${product.category}`}
            className="hover:text-primary transition-colors"
          >
            {categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground">{product.name}</span>
        </nav>

        {/* Product layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left — Image */}
          <div className="relative aspect-[4/5] overflow-hidden bg-card-hover">
            <Image
              src={product.image}
              alt={product.name}
              fill
              unoptimized
              className="object-cover"
            />
            {product.badge && (
              <span
                className={`absolute top-4 left-4 px-3 py-1.5 text-[10px] font-semibold tracking-wider uppercase ${badgeStyles[product.badge]}`}
              >
                {product.badge}
              </span>
            )}
          </div>

          {/* Right — Info */}
          <div className="flex flex-col">
            {/* Name */}
            <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-1">
              {product.name}
            </h1>

            {/* Edition */}
            {product.edition && (
              <p className="text-sm italic text-primary/80 mb-3 border-b border-primary/20 pb-2 inline-block">
                {product.edition}
              </p>
            )}

            {/* Rating */}
            <div className="flex items-center gap-2 mb-5">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.round(product.rating)
                        ? "text-primary fill-primary"
                        : "text-border"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl font-semibold text-foreground">
                &euro;{product.price}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-muted line-through">
                  &euro;{product.originalPrice}
                </span>
              )}
              {product.originalPrice && (
                <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium">
                  Save &euro;{product.originalPrice - product.price}
                </span>
              )}
            </div>

            {/* Color */}
            <div className="mb-6">
              <p className="text-sm text-muted mb-1">Colour</p>
              <p className="text-sm font-medium text-foreground">
                {product.color}
              </p>
            </div>

            {/* Badge */}
            {product.badge && (
              <div className="mb-6">
                <span
                  className={`inline-block px-3 py-1 text-[10px] font-semibold tracking-wider uppercase ${badgeStyles[product.badge]}`}
                >
                  {product.badge}
                </span>
              </div>
            )}

            {/* Description */}
            {product.description && (
              <p className="text-muted leading-relaxed mb-6">
                {product.description}
              </p>
            )}

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <ul className="space-y-2.5 mb-8">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <p className="text-sm text-muted">Quantity</p>
              <div className="flex items-center border border-border">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2.5 hover:bg-card-hover transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center text-sm font-medium">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-2.5 hover:bg-card-hover transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              className={`w-full py-4 text-base mb-6 flex items-center justify-center gap-2 font-medium tracking-wider uppercase transition-colors ${
                added
                  ? "bg-green-600 text-white"
                  : "btn btn-primary"
              }`}
              onClick={() => {
                addToCart(product, quantity);
                setAdded(true);
                setTimeout(() => setAdded(false), 2000);
              }}
            >
              {added ? (
                <>
                  <Check className="h-5 w-5" />
                  Added!
                </>
              ) : (
                <>
                  <ShoppingBag className="h-5 w-5" />
                  Add to Cart
                </>
              )}
            </button>

            {/* Shipping & Returns */}
            <div className="border-t border-border pt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted">
                <Truck className="h-4 w-4 text-primary shrink-0" />
                Free shipping on orders over &euro;75
              </div>
              <div className="flex items-center gap-3 text-sm text-muted">
                <RotateCcw className="h-4 w-4 text-primary shrink-0" />
                30-day returns — no questions asked
              </div>
            </div>

            {/* Artisan Guarantee */}
            <div className="border-t border-border pt-6 mt-6">
              <p className="text-xs text-muted italic leading-relaxed">
                Handcrafted by our Berlin atelier. Each piece is inspected and numbered.
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 lg:mt-28">
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
