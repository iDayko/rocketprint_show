import { Package, Settings, ShoppingBag, User } from "lucide-react";

export default function ProfilPage() {
  return (
    <div className="container mx-auto px-4 py-14 md:py-20">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="profile-sidebar">
          <div className="avatar"><User size={28} /></div>
          <h1 className="mt-4 text-xl font-black">Alex Martin</h1>
          <p className="text-sm text-foreground/50">Compte client</p>
          <nav className="mt-8 space-y-2">
            <a href="#commandes" className="profile-nav profile-nav-active"><Package size={17} /> Mes commandes</a>
            <a href="#compte" className="profile-nav"><Settings size={17} /> Paramètres</a>
          </nav>
        </aside>

        <main>
          <div className="flex items-end justify-between">
            <div><p className="section-kicker">Mon espace</p><h2 className="text-3xl font-black">Mes commandes</h2></div>
            <span className="level-pill">2 commandes</span>
          </div>
          <div className="mt-6 space-y-4">
            <article className="order-row"><span className="order-icon"><ShoppingBag size={20} /></span><div><p className="font-black">RP-2026-1842</p><p className="text-sm text-foreground/50">Bras robotique articulé · 69,99 €</p></div><span className="status-pill">Expédiée</span></article>
            <article className="order-row"><span className="order-icon"><ShoppingBag size={20} /></span><div><p className="font-black">RP-2026-1760</p><p className="text-sm text-foreground/50">Voiture robotisée · 49,99 €</p></div><span className="status-pill status-done">Livrée</span></article>
          </div>
        </main>
      </div>
    </div>
  );
}
