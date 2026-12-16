"use client";

import { useEffect, useState } from "react";
import { Box, PackageCheck, Trash2, Users } from "lucide-react";
import { PRODUCTS } from "@/lib/products";

type AdminTab = "products" | "orders" | "users";

type EditableProduct = {
  id: string;
  name: string;
  slug: string;
  price: number;
  stock: number;
};

const initialProducts: EditableProduct[] = PRODUCTS.map(({ id, name, slug, price, stock }) => ({ id, name, slug, price, stock }));

export default function AdminPage() {
  const [tab, setTab] = useState<AdminTab>("products");
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState([
    { id: "RP-2026-1842", customer: "Alex Martin", product: "Bras robotique", status: "Expédiée" },
    { id: "RP-2026-1841", customer: "Sarah Chen", product: "Grue robotisée", status: "Préparation" },
  ]);
  const [saved, setSaved] = useState(false);
  const [accounts, setAccounts] = useState<Array<{ name: string; email: string; role: string }>>([]);

  useEffect(() => {
    const rawProducts = localStorage.getItem("rocketprint-admin-products");
    if (rawProducts) setProducts(JSON.parse(rawProducts));

    const rawOrders = localStorage.getItem("rocketprint-admin-orders");
    if (rawOrders) setOrders(JSON.parse(rawOrders));

    const rawAccounts = localStorage.getItem("rocketprint-accounts");
    if (rawAccounts) setAccounts(JSON.parse(rawAccounts));
  }, []);

  function updateProduct(id: string, field: "name" | "price" | "stock", value: string) {
    setProducts((current) => current.map((product) => product.id === id ? { ...product, [field]: field === "name" ? value : Number(value) } : product));
  }

  function saveProducts() {
    localStorage.setItem("rocketprint-admin-products", JSON.stringify(products));
    setSaved(true);
  }

  function removeProduct(id: string) {
    const next = products.filter((product) => product.id !== id);
    setProducts(next);
    localStorage.setItem("rocketprint-admin-products", JSON.stringify(next));
  }

  function updateOrderStatus(id: string, status: string) {
    setOrders((current) => {
      const next = current.map((order) => order.id === id ? { ...order, status } : order);
      localStorage.setItem("rocketprint-admin-orders", JSON.stringify(next));
      return next;
    });
  }

  return (
    <div className="container mx-auto px-4 py-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div><p className="section-kicker">Administration</p><h1 className="page-title">Gestion du site</h1></div>
        {tab === "products" && <button type="button" onClick={saveProducts} className="primary-button"><PackageCheck size={18} /> Enregistrer les modifications</button>}
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        <button type="button" onClick={() => setTab("products")} className={`profile-nav ${tab === "products" ? "profile-nav-active" : ""}`}><Box size={17} /> Produits</button>
        <button type="button" onClick={() => setTab("orders")} className={`profile-nav ${tab === "orders" ? "profile-nav-active" : ""}`}><PackageCheck size={17} /> Commandes</button>
        <button type="button" onClick={() => setTab("users")} className={`profile-nav ${tab === "users" ? "profile-nav-active" : ""}`}><Users size={17} /> Utilisateurs</button>
      </div>

      {saved && tab === "products" && <p className="mt-5 text-sm font-bold text-emerald-400">Modifications enregistrées.</p>}

      {tab === "products" && (
        <section className="mt-6 table-panel">
          <div className="grid grid-cols-1 gap-3 border-b border-card-border px-5 py-4 text-xs font-black uppercase tracking-wider text-foreground/45 md:grid-cols-[2fr_1fr_1fr_auto]">Nom · Prix · Stock · Action</div>
          {products.map((product) => (
            <div key={product.id} className="grid grid-cols-1 gap-3 border-b border-card-border p-5 last:border-0 md:grid-cols-[2fr_1fr_1fr_auto] md:items-center">
              <input className="admin-input" aria-label="Nom du produit" value={product.name} onChange={(event) => updateProduct(product.id, "name", event.target.value)} />
              <input className="admin-input" aria-label="Prix" type="number" min="0" step="0.01" value={product.price} onChange={(event) => updateProduct(product.id, "price", event.target.value)} />
              <input className="admin-input" aria-label="Stock" type="number" min="0" value={product.stock} onChange={(event) => updateProduct(product.id, "stock", event.target.value)} />
              <button type="button" onClick={() => removeProduct(product.id)} className="danger-button" title="Supprimer le produit"><Trash2 size={16} /></button>
            </div>
          ))}
        </section>
      )}

      {tab === "orders" && (
        <section className="mt-6 table-panel">
          {orders.map((order) => (
            <div key={order.id} className="grid gap-3 border-b border-card-border p-5 last:border-0 md:grid-cols-[1fr_1.5fr_1.5fr_1fr] md:items-center">
              <strong>{order.id}</strong><span className="text-foreground/60">{order.customer}</span><span className="text-foreground/60">{order.product}</span>
              <select className="admin-input" value={order.status} onChange={(event) => updateOrderStatus(order.id, event.target.value)}>
                <option>Préparation</option><option>Expédiée</option><option>Livrée</option><option>Annulée</option>
              </select>
            </div>
          ))}
        </section>
      )}

      {tab === "users" && (
        <section className="mt-6 table-panel p-6">
          <h2 className="font-black">Comptes enregistrés sur cet appareil</h2>
          {accounts.length === 0 ? (
            <p className="mt-3 text-sm text-foreground/55">Aucun compte créé pour le moment.</p>
          ) : (
            <div className="mt-5 space-y-3">
              {accounts.map((account) => (
                <div key={account.email} className="flex items-center justify-between rounded-lg border border-card-border p-4">
                  <div><p className="font-black">{account.name}</p><p className="text-sm text-foreground/50">{account.email}</p></div>
                  <span className="status-pill">{account.role}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
