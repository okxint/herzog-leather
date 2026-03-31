import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import {
  getProductsByCategory,
  getCategoryBySlug,
  categories,
  type Category,
} from "@/lib/products";

export async function generateStaticParams() {
  return categories.map((c) => ({ category: c.id }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);

  if (!cat) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(category as Category);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-hero-bg text-hero-fg py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-light mb-8">
            <Link
              href="/"
              className="hover:text-primary-light transition-colors"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href="/shop"
              className="hover:text-primary-light transition-colors"
            >
              Shop
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-hero-fg">{cat.name}</span>
          </nav>

          <h1 className="font-serif text-4xl md:text-5xl mb-4">{cat.name}</h1>
          <p className="text-muted-light text-lg max-w-2xl">
            {cat.description}
          </p>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <p className="text-sm text-muted mb-8">
          {categoryProducts.length} product
          {categoryProducts.length !== 1 ? "s" : ""}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {categoryProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted text-lg">
              No products in this category yet.
            </p>
            <Link href="/shop" className="btn btn-secondary mt-6 inline-flex">
              Browse All Products
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
