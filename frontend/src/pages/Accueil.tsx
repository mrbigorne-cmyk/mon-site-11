import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import { usePageVisibility } from '../hooks/useQueries';
import { Zap, Shield, Clock, Award } from 'lucide-react';

export default function Accueil() {
  const navigate = useNavigate();
  const { data: visibility } = usePageVisibility();

  const features = [
    {
      icon: Zap,
      title: 'Expertise Technique',
      description: 'Des solutions électriques professionnelles adaptées à vos besoins',
    },
    {
      icon: Shield,
      title: 'Sécurité Garantie',
      description: 'Conformité aux normes et sécurité maximale pour tous nos travaux',
    },
    {
      icon: Clock,
      title: 'Disponibilité',
      description: 'Service rapide et efficace pour vos urgences électriques',
    },
    {
      icon: Award,
      title: 'Qualité Certifiée',
      description: 'Travaux de qualité supérieure avec garantie',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section with Banner GIF */}
      <section className="relative w-full bg-[#182848]">
        <img
          src="https://i.imgur.com/bF4LN7S.gif"
          alt="BIGELEC Solutions Électrique"
          className="mx-auto h-auto w-full max-w-6xl object-cover"
          style={{ maxHeight: '500px', imageRendering: 'auto' }}
        />
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Pourquoi Choisir BIGELEC ?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Une expertise reconnue et un service de qualité pour tous vos besoins électriques
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group rounded-lg border border-border bg-card p-6 transition-all hover:border-primary hover:shadow-lg"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section — affichée uniquement si l'interrupteur Contact est activé dans /admin1109 */}
      {visibility?.contact && (
        <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Besoin d'un Électricien ?
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Contactez-nous dès aujourd'hui pour un devis gratuit
            </p>
            <Button size="lg" onClick={() => navigate({ to: '/contact' })}>
              Demander un Devis
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}
