"use client";

import { Shield, Leaf, Package, RefreshCw } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

const valueItems = [
  { icon: Shield, titleKey: "values.rfid", descKey: "values.rfidDesc" },
  { icon: Leaf, titleKey: "values.leather", descKey: "values.leatherDesc" },
  { icon: Package, titleKey: "values.shipping", descKey: "values.shippingDesc" },
  { icon: RefreshCw, titleKey: "values.returns", descKey: "values.returnsDesc" },
];

export default function BrandValues() {
  const { t } = useLanguage();

  return (
    <section className="py-16 lg:py-20 border-t border-b border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-border">
          {valueItems.map((value) => {
            const Icon = value.icon;
            return (
              <div key={value.titleKey} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
                <Icon className="h-6 w-6 text-primary mb-4" strokeWidth={1.5} />
                <h3 className="text-sm font-semibold tracking-wide text-foreground mb-2">
                  {t(value.titleKey)}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {t(value.descKey)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
