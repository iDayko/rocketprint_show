"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Box, PackageCheck, Plus, Trash2, Users } from "lucide-react";
import { PRODUCTS, ProductComponent } from "@/lib/products";

type AdminTab = "products" | "orders" | "users";

type EditableProduct = {
  id: string;
  name: string;
  slug: string;
  price: number;
  stock: number;
  imageUrl: string;
  modelUrl: string;
  components: ProductComponent[];
};

const initialProducts: EditableProduct[] = PRODUCTS.map(({ id, name, slug, price, stock, imageUrl, modelUrl, components }) => ({ id, name, slug, price, stock, imageUrl, modelUrl, components }));

export default function AdminPage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState<boolean | null>(null);
  const [tab, setTab] = useState<AdminTab>("products");
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState([
    { id: "RP-2026-1842", customer: "Alex Martin", product: "Bras robotique", status: "Expédiée" },
    { id: "RP-2026-1841", customer: "Sarah Chen", product: "Grue robotisée", status: "Préparation" },
  ]);
  const [saved, setSaved] = useState(false);
  const [glbError, setGlbError] = useState("");
  const [accounts, setAccounts] = useState<Array<{ name: string; email: string; role: string }>>([]);

  useEffect(() => {
    const rawSession = localStorage.getItem("rocketprint-session");
    const session = rawSession ? JSON.parse(rawSession) : null;
    if (!session || session.role !== "ADMIN") {
      setAuthorized(false);
      router.replace("/login");
      return;
    }
    setAuthorized(true);

    const rawProducts = localStorage.getItem("rocketprint-admin-products");
    if (rawProducts) setProducts(JSON.parse(rawProducts));

    const rawOrders = localStorage.getItem("rocketprint-admin-orders");
    if (rawOrders) setOrders(JSON.parse(rawOrders));

    const rawAccounts = localStorage.getItem("rocketprint-accounts");
    if (rawAccounts) setAccounts(JSON.parse(rawAccounts));
  }, [router]);

  function updateProduct(id: string, field: "name" | "price" | "stock" | "imageUrl" | "modelUrl", value: string) {
    setProducts((current) => current.map((product) => product.id === id ? {
      ...product,
      [field]: field === "price" || field === "stock" ? Number(value) : value,
    } : product));
  }

  function updateComponent(id: string, componentId: string, field: "name" | "quantity", value: string) {
    setProducts((current) => current.map((product) => product.id === id ? {
      ...product,
      components: product.components.map((component) => component.id === componentId ? {
        ...component,
        [field]: field === "quantity" ? Number(value) : value,
      } : component),
    } : product));
  }

  function addComponent(id: string) {
    setProducts((current) => current.map((product) => product.id === id ? {
      ...product,
      components: [...product.components, { id: `component-${Date.now()}`, name: "Nouvelle pièce", quantity: 1 }],
    } : product));
  }

  function removeComponent(id: string, componentId: string) {
    setProducts((current) => current.map((product) => product.id === id ? {
      ...product,
      components: product.components.filter((component) => component.id !== componentId),
    } : product));
  }

  function updateImage(id: string, file: File | undefined) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => updateProduct(id, "imageUrl", String(reader.result));
    reader.readAsDataURL(file);
  }

  function saveProducts() {
    const invalidModel = products.find((product) => product.modelUrl && !product.modelUrl.toLowerCase().endsWith(".glb"));
    if (invalidModel) {
      setGlbError(`Le modèle de « ${invalidModel.name} » doit être un fichier .glb.`);
      setSaved(false);
      return;
    }

    setGlbError("");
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

  if (authorized === null) {
    return <div className="container mx-auto px-4 py-20 text-center text-foreground/60">Vérification de l’accès...</div>;
  }

  if (!authorized) {
    return <div className="container mx-auto px-4 py-20 text-center"><h1 className="text-3xl font-black">Accès réservé aux administrateurs</h1><button type="button" onClick={() => router.push("/login")} className="primary-button mx-auto mt-6">Se connecter</button></div>;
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
      {glbError && tab === "products" && <p className="mt-5 text-sm font-bold text-red-400">{glbError}</p>}

      {tab === "products" && (
        <section className="mt-6 table-panel">
          {products.map((product) => (
            <article key={product.id} className="border-b border-card-border p-5 last:border-0">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_0.6fr_0.6fr_auto]">
                <label className="auth-label">Nom<input className="admin-input" value={product.name} onChange={(event) => updateProduct(product.id, "name", event.target.value)} /></label>
                <label className="auth-label">Prix (€)<input className="admin-input" type="number" min="0" step="0.01" value={product.price} onChange={(event) => updateProduct(product.id, "price", event.target.value)} /></label>
                <label className="auth-label">Stock<input className="admin-input" type="number" min="0" value={product.stock} onChange={(event) => updateProduct(product.id, "stock", event.target.value)} /></label>
                <button type="button" onClick={() => removeProduct(product.id)} className="danger-button self-end" title="Supprimer le produit"><Trash2 size={16} /></button>
              </div>

              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <label className="auth-label">Image de présentation
                  <input className="admin-input" type="file" accept="image/*" onChange={(event) => updateImage(product.id, event.target.files?.[0])} />
                  <input className="admin-input" type="text" value={product.imageUrl.startsWith("data:") ? "Image locale téléversée" : product.imageUrl} onChange={(event) => updateProduct(product.id, "imageUrl", event.target.value)} />
                </label>
                <label className="auth-label">Modèle 3D (.glb)
                  <input className="admin-input" type="text" placeholder="/models/produit.glb" value={product.modelUrl} onChange={(event) => updateProduct(product.id, "modelUrl", event.target.value)} />
                </label>
              </div>

              <div className="mt-5">
                <div className="mb-3 flex items-center justify-between"><h3 className="text-sm font-black">Composants du kit</h3><button type="button" onClick={() => addComponent(product.id)} className="profile-nav"><Plus size={15} /> Ajouter</button></div>
                <div className="space-y-2">
                  {product.components.map((component) => (
                    <div key={component.id} className="grid gap-2 md:grid-cols-[1fr_120px_auto]">
                      <input className="admin-input" aria-label="Nom du composant" value={component.name} onChange={(event) => updateComponent(product.id, component.id, "name", event.target.value)} />
                      <input className="admin-input" aria-label="Quantité" type="number" min="1" value={component.quantity} onChange={(event) => updateComponent(product.id, component.id, "quantity", event.target.value)} />
                      <button type="button" onClick={() => removeComponent(product.id, component.id)} className="danger-button" title="Supprimer le composant"><Trash2 size={16} /></button>
                    </div>
                  ))}
                </div>
              </div>
            </article>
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
