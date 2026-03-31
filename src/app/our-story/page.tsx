import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const milestones = [
  {
    year: "2019",
    title: "The Idea",
    description:
      "Founded in Munich by two lifelong friends frustrated by disposable fashion. They set out to create leather goods that outlast trends.",
  },
  {
    year: "2020",
    title: "First Workshop",
    description:
      "HERZOG opened its first atelier in a converted brewery in Munich's Glockenbach district. Every piece was cut and stitched by hand.",
  },
  {
    year: "2021",
    title: "Italian Partnership",
    description:
      "We partnered with a fourth-generation tannery in Tuscany, securing exclusive access to some of the finest vegetable-tanned hides in Europe.",
  },
  {
    year: "2023",
    title: "Carbon Neutral",
    description:
      "HERZOG achieved carbon-neutral operations across sourcing, production, and shipping — without compromising on quality.",
  },
  {
    year: "2024",
    title: "The Collection Grows",
    description:
      "From wallets to weekenders, HERZOG expanded its range while staying true to the founding principle: fewer things, made better.",
  },
];

const values = [
  {
    title: "Precision",
    description:
      "German engineering applied to every pattern, every stitch, every edge. We measure twice and cut once — always.",
  },
  {
    title: "Provenance",
    description:
      "We know the name of every tannery, every artisan. Full traceability from hide to finished product.",
  },
  {
    title: "Patience",
    description:
      "Good leather cannot be rushed. Vegetable tanning takes 40 days. We wait, because the result is worth it.",
  },
];

export default function OurStoryPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-28 lg:py-36 bg-hero-bg text-hero-fg grain-overlay overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url(https://images.pexels.com/photos/4452642/pexels-photo-4452642.jpeg?auto=compress&cs=tinysrgb&w=1600)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <p className="text-primary-light text-sm font-medium tracking-[0.2em] uppercase mb-6">
            Est. 2019 &middot; Munich, Germany
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
            Our Story
          </h1>
          <p className="text-muted-light text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            HERZOG was born from a simple belief: the things you carry every day
            should be worthy of the life you lead.
          </p>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6 leading-snug">
                Where German engineering meets Italian leather
              </h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  In a quiet workshop in Munich, our artisans begin each
                  morning the same way they have for years — selecting hides,
                  sharpening tools, and preparing for a day of unhurried work.
                  There are no assembly lines here. Each product passes through
                  a single pair of hands from start to finish.
                </p>
                <p>
                  Our leather is sourced exclusively from family-run tanneries
                  in Tuscany, where the art of vegetable tanning has been
                  perfected over centuries. It is a slower process — 40 days
                  versus the 24 hours of chrome tanning — but the result is
                  leather that breathes, develops a rich patina, and only grows
                  more beautiful with age.
                </p>
                <p>
                  We apply German precision to every step: computer-aided
                  pattern design for zero waste, hand-stitching with waxed
                  linen thread at 7 stitches per inch, and edge finishing that
                  takes three separate passes. The result is a product built to
                  outlast fashion, outlast trends, and outlast you.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/4173290/pexels-photo-4173290.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Leather crafting in our Munich workshop"
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-28 bg-card-hover">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              Our Journey
            </h2>
            <div className="divider-gold mx-auto" />
          </div>

          <div className="space-y-12">
            {milestones.map((m, i) => (
              <div
                key={m.year}
                className={`flex flex-col md:flex-row gap-6 md:gap-12 ${
                  i % 2 === 1 ? "md:flex-row-reverse md:text-right" : ""
                }`}
              >
                <div className="md:w-24 shrink-0">
                  <span className="font-serif text-3xl text-primary">
                    {m.year}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-xl text-foreground mb-2">
                    {m.title}
                  </h3>
                  <p className="text-muted leading-relaxed">
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              What We Stand For
            </h2>
            <div className="divider-gold mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {values.map((v) => (
              <div key={v.title} className="text-center px-4">
                <h3 className="font-serif text-xl text-foreground mb-3">
                  {v.title}
                </h3>
                <p className="text-muted leading-relaxed text-sm">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop Image */}
      <section className="py-20 lg:py-28 bg-card-hover">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/6654763/pexels-photo-6654763.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="HERZOG workshop artisan at work"
                fill
                unoptimized
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/575435/pexels-photo-575435.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Leather hides drying in the Tuscan sun"
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-hero-bg text-hero-fg grain-overlay">
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-4">
            Experience the Difference
          </h2>
          <p className="text-muted-light mb-8 leading-relaxed">
            Feel the weight of quality leather. See the precision of every
            stitch. Discover why HERZOG owners say their favourite accessory is
            the one they never have to replace.
          </p>
          <Link href="/shop" className="btn btn-primary">
            Shop the Collection
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
