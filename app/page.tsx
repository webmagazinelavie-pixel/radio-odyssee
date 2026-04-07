const pillars = [
  {
    title: 'Catalogue organisé',
    description:
      '250 dossiers thématiques (10 à 15 pièces chacun), avec aperçu audio 30-60 sec, tags et recherche rapide.',
  },
  {
    title: 'Vente simple',
    description:
      'Chaque dossier vendu entre 5,97 $ et 9,97 $, paiement sécurisé, facture automatique et téléchargement instantané.',
  },
  {
    title: 'Licence claire',
    description:
      'Utilisation autorisée pour podcasts, vidéos, radio et projets clients; revente de la musique strictement interdite.',
  },
  {
    title: 'Protection maximale',
    description:
      'Liens de téléchargement signés et expirables, limite de tentatives, journalisation des accès et watermark optionnel.',
  },
]

const stack = [
  'Stockage WAV: Cloudflare R2 ou AWS S3 (stable et économique)',
  'Front-end boutique: Next.js + recherche par thème',
  'Paiements: Stripe (cartes + Apple/Google Pay)',
  'Distribution: liens sécurisés à durée limitée + anti-partage basique',
  'Licence: PDF généré automatiquement à chaque commande',
]

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-10">
        <p className="mb-3 text-sm uppercase tracking-[0.2em] text-gold">Odyssey Music</p>
        <h1 className="mb-4 text-4xl font-semibold leading-tight md:text-5xl">
          Plateforme prête à vendre vos packs instrumentaux WAV
        </h1>
        <p className="max-w-3xl text-mist">
          Voici une base concrète, facile et efficace pour héberger vos pièces (Suno Pro), vendre vos dossiers
          thématiques et livrer une licence d’usage professionnelle — sans autoriser la revente.
        </p>
      </header>

      <section className="mb-10 grid gap-4 md:grid-cols-2">
        {pillars.map((item) => (
          <article key={item.title} className="card">
            <h2 className="mb-2 text-xl font-semibold text-gold-light">{item.title}</h2>
            <p className="text-sm text-mist">{item.description}</p>
          </article>
        ))}
      </section>

      <section className="card mb-8">
        <h2 className="mb-3 text-2xl font-semibold">Stack recommandée (simple + pro)</h2>
        <ul className="list-disc space-y-2 pl-6 text-mist">
          {stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="mb-3 text-2xl font-semibold">Prochaine étape</h2>
        <p className="mb-4 text-mist">
          Commencez avec 10 dossiers pilotes, validez le tunnel de vente, puis importez les 250 dossiers en lot.
          Cette approche réduit les risques et permet d’ajuster vos prix rapidement.
        </p>
        <p className="text-sm text-gold-light">
          Conseil légal: faites valider votre licence finale par un juriste local avant mise en ligne publique.
        </p>
      </section>
    </main>
  )
}
