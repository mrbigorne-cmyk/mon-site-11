export default function Services() {
  const services = [
    {
      icon: '/assets/generated/electrical-installation-icon-transparent.dim_64x64.png',
      title: 'Installation Électrique',
      description:
        'Installation complète de systèmes électriques pour logements neufs et rénovations. Mise aux normes et raccordements.',
    },
    {
      icon: '/assets/generated/electrical-maintenance-icon-transparent.dim_64x64.png',
      title: 'Maintenance Préventive',
      description:
        'Entretien régulier de vos installations électriques pour garantir leur bon fonctionnement et prévenir les pannes.',
    },
    {
      icon: '/assets/generated/electrical-wiring-icon-transparent.dim_64x64.png',
      title: 'Câblage et Réseau',
      description:
        'Installation de câblage structuré, réseau informatique et téléphonique pour particuliers et professionnels.',
    },
    {
      icon: '/assets/generated/electrical-safety-icon-transparent.dim_64x64.png',
      title: 'Mise en Sécurité',
      description:
        'Diagnostic et mise en conformité de vos installations électriques selon les normes en vigueur.',
    },
    {
      icon: '/assets/generated/electrical-panel-icon-transparent.dim_64x64.png',
      title: 'Tableaux Électriques',
      description:
        'Installation et rénovation de tableaux électriques avec protection différentielle et disjoncteurs adaptés.',
    },
    {
      icon: '/assets/generated/electrical-emergency-icon-transparent.dim_64x64.png',
      title: 'Dépannage Urgent',
      description:
        'Intervention rapide pour tous vos problèmes électriques : pannes, courts-circuits, disjonctions.',
    },
  ];

  const faqs = [
    {
      question: 'Dans quelles communes intervient BIGELEC ?',
      answer:
        'BIGELEC est basé à Velaux (13880) et couvre les communes alentours dans les Bouches-du-Rhône : La Fare-les-Oliviers, Rognac, Vitrolles, Ventabren, Coudoux, Berre-l’Étang et le secteur d’Aix-en-Provence.',
    },
    {
      question: 'Quels types de travaux électriques sont pris en charge ?',
      answer:
        'Les prestations couvrent l’électricité générale en neuf et en rénovation, la mise en conformité selon la norme NF C 15-100, le remplacement de tableaux électriques, le câblage réseau ainsi que la recherche de pannes.',
    },
    {
      question: 'Pourquoi faire vérifier ou rénover un tableau électrique ancien ?',
      answer:
        'Un tableau électrique aux normes NF C 15-100 équipé de disjoncteurs divisionnaires et d’interrupteurs différentiels 30 mA protège les personnes contre les risques d’électrocution et sécurise les appareils domestiques.',
    },
    {
      question: 'BIGELEC intervient-il auprès des particuliers et des professionnels ?',
      answer:
        'Oui, les solutions électriques sont conçues aussi bien pour les maisons individuelles et appartements que pour les locaux commerciaux, bureaux et ateliers.',
    },
  ];

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">Nos Services</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            BIGELEC vous propose une gamme complète de services électriques pour répondre à tous vos
            besoins, du particulier au professionnel.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="group rounded-lg border border-border bg-card p-8 transition-all hover:border-primary hover:shadow-lg"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary">
                <img
                  src={service.icon}
                  alt={service.title}
                  className="h-12 w-12 object-contain transition-all group-hover:brightness-0 group-hover:invert"
                />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 rounded-lg border border-border bg-muted/30 p-8 text-center">
          <h2 className="mb-4 text-2xl font-bold text-foreground">
            Un Service Personnalisé
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Chaque projet est unique. Nous étudions vos besoins spécifiques pour vous proposer des
            solutions adaptées et un accompagnement personnalisé de A à Z.
          </p>
        </div>

        {/* FAQ Section pour le référencement local et les moteurs IA */}
        <section className="mt-16">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold text-foreground">
              Questions Fréquentes sur nos Prestations Électriques
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Informations pratiques sur l’électricité générale, la mise aux normes et notre secteur géographique.
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-lg border border-border bg-card p-6 shadow-sm"
              >
                <h3 className="mb-2 text-lg font-semibold text-foreground">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
