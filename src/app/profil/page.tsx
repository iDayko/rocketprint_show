"use client";

import { useEffect, useState } from "react";
import { Package, Settings, ShoppingBag, User } from "lucide-react";

type Section = "orders" | "settings";

export default function ProfilPage() {
  const [section, setSection] = useState<Section>("orders");
  const [name, setName] = useState("Alex Martin");
  const [email, setEmail] = useState("alex@example.com");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("rocketprint-profile");
    if (raw) {
      const profile = JSON.parse(raw);
      setName(profile.name || "Alex Martin");
      setEmail(profile.email || "alex@example.com");
    }
  }, []);

  function saveProfile(event: React.FormEvent) {
    event.preventDefault();
    localStorage.setItem("rocketprint-profile", JSON.stringify({ name, email }));
    setSaved(true);
  }

  return (
    <div className="container mx-auto px-4 py-14 md:py-20">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="profile-sidebar">
          <div className="avatar"><User size={28} /></div>
          <h1 className="mt-4 text-xl font-black">{name}</h1>
          <p className="text-sm text-foreground/50">Compte client</p>
          <nav className="mt-8 space-y-2">
            <button type="button" onClick={() => setSection("orders")} className={`profile-nav w-full ${section === "orders" ? "profile-nav-active" : ""}`}><Package size={17} /> Mes commandes</button>
            <button type="button" onClick={() => setSection("settings")} className={`profile-nav w-full ${section === "settings" ? "profile-nav-active" : ""}`}><Settings size={17} /> Paramètres</button>
          </nav>
        </aside>

        <main>
          {section === "orders" ? (
            <>
              <div className="flex items-end justify-between">
                <div><p className="section-kicker">Mon espace</p><h2 className="text-3xl font-black">Mes commandes</h2></div>
                <span className="level-pill">2 commandes</span>
              </div>
              <div className="mt-6 space-y-4">
                <article className="order-row"><span className="order-icon"><ShoppingBag size={20} /></span><div><p className="font-black">RP-2026-1842</p><p className="text-sm text-foreground/50">Bras robotique articulé · 69,99 €</p></div><span className="status-pill">Expédiée</span></article>
                <article className="order-row"><span className="order-icon"><ShoppingBag size={20} /></span><div><p className="font-black">RP-2026-1760</p><p className="text-sm text-foreground/50">Voiture robotisée · 49,99 €</p></div><span className="status-pill status-done">Livrée</span></article>
              </div>
            </>
          ) : (
            <>
              <div><p className="section-kicker">Mon compte</p><h2 className="text-3xl font-black">Paramètres du profil</h2></div>
              <form onSubmit={saveProfile} className="support-form mt-6">
                <div className="grid gap-5 md:grid-cols-2">
                  <label>Nom complet<input value={name} onChange={(event) => setName(event.target.value)} required /></label>
                  <label>Adresse e-mail<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
                </div>
                <div className="mt-6 flex items-center justify-between gap-4">
                  {saved ? <p className="text-sm font-bold text-emerald-400">Profil enregistré.</p> : <span />}
                  <button type="submit" className="primary-button">Enregistrer</button>
                </div>
              </form>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
