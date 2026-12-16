export default function SavPage() {
  return (
    <div className="container mx-auto px-4 py-14 md:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="section-kicker">Service après-vente</p>
          <h1 className="page-title">Comment pouvons-nous <span>vous aider ?</span></h1>
          <p className="mt-5 text-foreground/60">Décrivez votre problème. Notre équipe vous répondra sur le plus bref délai.</p>
        </div>

        <form action="mailto:support@rocketprint.fr" method="post" encType="text/plain" className="support-form mt-10">
          <div className="grid gap-5 md:grid-cols-2">
            <label>Nom complet<input name="nom" required placeholder="Votre nom" /></label>
            <label>Adresse e-mail<input name="email" type="email" required placeholder="vous@example.com" /></label>
          </div>
          <label>Catégorie<select name="categorie" required><option value="">Sélectionnez une catégorie</option><option>Assemblage</option><option>Électronique</option><option>Livraison</option><option>Pièce manquante</option></select></label>
          <label>Votre demande<textarea name="message" required rows={7} placeholder="Expliquez-nous précisément ce que vous observez..." /></label>
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-foreground/45">Réponse généralement sous 24 heures ouvrées.</p>
            <button type="submit" className="primary-button">Envoyer la demande <span>→</span></button>
          </div>
        </form>
      </div>
    </div>
  );
}
