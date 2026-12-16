import { Box, CircleDollarSign, PackageCheck, TicketCheck, Users } from "lucide-react";

export default function AdminPage() {
  const stats = [
    { label: "Chiffre d'affaires", value: "12 480 €", icon: CircleDollarSign, change: "+18%" },
    { label: "Commandes", value: "184", icon: Box, change: "+12" },
    { label: "Clients", value: "96", icon: Users, change: "+8" },
    { label: "Tickets SAV", value: "7", icon: TicketCheck, change: "3 urgents" },
  ];

  return (
    <div className="container mx-auto px-4 py-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="section-kicker">Administration</p><h1 className="page-title">Tableau de bord</h1></div><button className="primary-button"><PackageCheck size={18} /> Gérer les stocks</button></div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, change }) => (
          <article key={label} className="stat-card"><div className="stat-icon"><Icon size={20} /></div><p className="mt-5 text-sm text-foreground/55">{label}</p><div className="mt-1 flex items-end justify-between"><strong className="text-3xl">{value}</strong><span className="text-xs font-bold text-emerald-400">{change}</span></div></article>
        ))}
      </div>
      <section className="mt-6 table-panel">
        <div className="flex items-center justify-between border-b border-card-border px-6 py-5"><h2 className="font-black">Dernières commandes</h2><span className="text-xs font-bold text-orange-400">Voir tout</span></div>
        {[['RP-2026-1842','Alex Martin','Bras robotique','69,99 €','Expédiée'],['RP-2026-1841','Sarah Chen','Grue robotisée','79,99 €','Préparation'],['RP-2026-1839','Thomas Leroy','Voiture robotisée','49,99 €','Livrée']].map((row) => (
          <div key={row[0]} className="order-table-row">{row.map((cell, i) => <span key={cell} className={i === 4 ? 'status-pill' : ''}>{cell}</span>)}</div>
        ))}
      </section>
    </div>
  );
}
