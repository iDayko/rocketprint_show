"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { PRODUCTS, Product } from "@/lib/products";

export default function CataloguePage() {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);

  useEffect(() => {
    const raw = localStorage.getItem("rocketprint-admin-products");
    if (!raw) return;

    const edited = JSON.parse(raw) as Array<{ id: string; name: string; slug: string; price: number; stock: number; imageUrl: string; modelUrl: string; components: typeof PRODUCTS[number]["components"] }>;
    setProducts(PRODUCTS.map((product) => {
      const override = edited.find((item) => item.id === product.id);
      return override ? {
        ...product,
        name: override.name,
        price: override.price,
        stock: override.stock,
        imageUrl: override.imageUrl,
        modelUrl: override.modelUrl,
        components: override.components,
      } : product;
    }).filter((product) => edited.some((item) => item.id === product.id)));
  }, []);

  return (
    <div className="container mx-auto px-4 py-14 md:py-20">
      <div className="mb-12 max-w-3xl">
        <p className="section-kicker">Catalogue RocketPrint</p>
        <h1 className="page-title">Choisissez votre prochain <span>projet robotique</span></h1>
        <p className="mt-5 text-lg text-foreground/65">Des kits complets imprimés en 3D, accompagnés de leur guide d’assemblage et pensés pour apprendre en construisant.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {PRODUCTS.map((product, index) => (
          <article key={product.id} className="product-card group">
            <Link href={`/products/${product.slug}`} className="block">
              <div className="relative aspect-[16/11] overflow-hidden border-b border-card-border bg-slate-950">
                <Image src={product.imageUrl} alt={product.name} fill className="object-cover transition duration-500 group-hover:scale-[1.04]" />
                <span className="absolute left-5 top-5 rounded-full bg-slate-950/75 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-orange-400 backdrop-blur">Kit 0{index + 1}</span>
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-black">{product.name}</h2>
                <p className="mt-3 min-h-20 text-sm leading-6 text-foreground/60">{product.description}</p>
                <div className="mt-6 flex items-center justify-between border-t border-card-border pt-5">
                  <div>
                    <span className="text-2xl font-black">{product.price.toFixed(2)} €</span>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-emerald-400">{product.stock} disponibles</p>
                  </div>
                  <span className="catalog-arrow" aria-hidden="true">↗</span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
