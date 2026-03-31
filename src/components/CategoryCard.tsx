"use client";

import Link from "next/link";
import Image from "next/image";

interface CategoryCardProps {
  name: string;
  image: string;
  description: string;
  productCount: number;
  href: string;
}

export default function CategoryCard({
  name,
  image,
  description,
  productCount,
  href,
}: CategoryCardProps) {
  return (
    <Link href={href} className="group block relative overflow-hidden">
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          unoptimized
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/60 transition-all duration-500" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <span className="inline-block self-start px-2.5 py-1 bg-white/20 backdrop-blur-sm text-[10px] font-medium tracking-wider uppercase text-white mb-3">
            {productCount} Products
          </span>
          <h3 className="font-serif text-2xl lg:text-3xl text-white mb-1">
            {name}
          </h3>
          <p className="text-sm text-white/70">{description}</p>
        </div>
      </div>
    </Link>
  );
}
