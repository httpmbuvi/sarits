import { useEffect, useState } from "react";
import { loadJSON } from "@/lib/storage";
import { DEFAULT_PRODUCTS, type Product } from "@/lib/products";
import { Sparkles } from "lucide-react";

export function LatestProducts() {
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);

  useEffect(() => {
    const s = loadJSON<Product[] | null>("sarit.products.v1", null);
    if (s && s.length) setProducts(s);
  }, []);

  // Sort newest first, take 8
  const latest = [...products].sort((a, b) => b.addedAt - a.addedAt).slice(0, 8);
  // Duplicate for seamless marquee
  const loop = [...latest, ...latest];

  return (
    <section className="relative overflow-hidden border-t bg-gradient-to-b from-background to-secondary/40 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5 animate-pulse" /> Latest Products
            </span>
            <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">Fresh on the shelves</h2>
            <p className="mt-1 text-sm text-muted-foreground">Hottest devices & deals at Sarit Shop this week.</p>
          </div>
        </div>
      </div>

      <div className="relative mt-10">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max gap-5 animate-marquee px-4 hover:[animation-play-state:paused]">
          {loop.map((p, i) => (
            <ProductCard key={`${p.id}-${i}`} product={p} index={i} />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-7xl gap-5 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {latest.slice(0, 4).map((p, i) => (
          <div
            key={p.id}
            className="group rounded-2xl border bg-card p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg animate-fade-in"
            style={{ animationDelay: `${i * 100}ms`, animationFillMode: "both" }}
          >
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-muted">
              <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <h3 className="line-clamp-1 font-semibold text-foreground">{p.name}</h3>
              <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">{p.tag}</span>
            </div>
            <div className="mt-1 text-sm font-bold text-primary">{p.price}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <div
      className="group w-64 shrink-0 rounded-2xl border bg-card p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <span className="absolute left-2 top-2 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow">
          {product.tag}
        </span>
      </div>
      <h3 className="mt-3 line-clamp-1 font-semibold text-foreground">{product.name}</h3>
      <div className="text-sm font-bold text-primary">{product.price}</div>
    </div>
  );
}
