import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import BrandValues from "@/components/BrandValues";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import NewsletterSection from "@/components/NewsletterSection";
import { categories, getFeaturedProducts } from "@/lib/products";

export default function Home() {
  const featured = getFeaturedProducts();

  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Brand Values */}
      <BrandValues />

      {/* Shop by Category */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              Shop by Category
            </h2>
            <div className="divider-gold mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.slice(0, 3).map((cat) => (
              <CategoryCard
                key={cat.id}
                name={cat.name}
                image={cat.image}
                description={cat.description}
                productCount={cat.productCount}
                href={`/shop/${cat.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Artisan Story */}
      <section className="py-20 lg:py-28 bg-secondary/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <p className="text-primary text-sm font-medium tracking-[0.15em] uppercase mb-4">
              The Atelier
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              Made by Hand, Made to Last
            </h2>
            <div className="divider-gold mx-auto" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="font-serif text-4xl md:text-5xl text-foreground mb-2">16</p>
              <p className="text-sm text-muted tracking-wide uppercase">Products</p>
            </div>
            <div>
              <p className="font-serif text-4xl md:text-5xl text-foreground mb-2">3</p>
              <p className="text-sm text-muted tracking-wide uppercase">Collections</p>
            </div>
            <div>
              <p className="font-serif text-4xl md:text-5xl text-foreground mb-2">Berlin</p>
              <p className="text-sm text-muted tracking-wide uppercase">Handmade in</p>
            </div>
            <div>
              <p className="font-serif text-4xl md:text-5xl text-foreground mb-2">Ltd.</p>
              <p className="text-sm text-muted tracking-wide uppercase">Limited Editions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-20 lg:py-28 bg-card-hover">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              Bestsellers
            </h2>
            <div className="divider-gold mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/shop" className="btn btn-secondary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Craftsmanship Teaser */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text */}
            <div>
              <p className="text-primary text-sm font-medium tracking-[0.15em] uppercase mb-4">
                Small-Batch Production
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6 leading-snug">
                Every stitch tells a story
              </h2>
              <p className="text-muted leading-relaxed mb-8">
                At HERZOG, we produce in small batches — never mass-manufactured.
                Each piece begins as a carefully selected European hide and passes
                through the hands of master artisans in our Berlin atelier who cut,
                stitch, and finish every detail by hand. Every item is numbered and
                made in limited quantities. When a run sells out, it&apos;s gone
                for good. The result is leather goods that develop character over
                years of daily use — ageing gracefully into something uniquely yours.
              </p>
              <Link
                href="/our-story"
                className="btn btn-dark"
              >
                Learn More
              </Link>
            </div>

            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/4173290/pexels-photo-4173290.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Leather crafting workshop"
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Edition Callout Banner */}
      <section className="py-12 bg-hero-bg text-hero-fg">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <p className="font-serif text-xl md:text-2xl italic leading-relaxed">
            &ldquo;Each piece is numbered and made in limited quantities. When they&apos;re gone, they&apos;re gone.&rdquo;
          </p>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterSection />
    </>
  );
}
