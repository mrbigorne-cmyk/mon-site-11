import { useState } from 'react';
import { useGetRealisations, RealisationItem } from '../hooks/useQueries';
import { MapPin, Calendar, X, Maximize2 } from 'lucide-react';

export default function Realisations() {
  const { data: realisations = [], isLoading } = useGetRealisations();
  const [selectedItem, setSelectedItem] = useState<RealisationItem | null>(null);

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
            Nos Réalisations
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Découvrez nos chantiers électriques réalisés à Velaux et dans les Bouches-du-Rhône.
          </p>
        </div>

        {isLoading ? (
          <div className="text-center text-muted-foreground">Chargement des réalisations...</div>
        ) : realisations.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-lg border border-border bg-card p-10 text-center">
            <h2 className="mb-2 text-2xl font-semibold text-foreground">
              Galerie en cours de préparation
            </h2>
            <p className="text-muted-foreground">
              Nos prochaines réalisations de chantiers seront publiées très prochainement.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {realisations.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group cursor-pointer overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-muted">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute right-3 top-3 rounded-full bg-background/80 p-2 text-foreground opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1 font-medium text-primary">
                      <MapPin className="h-3.5 w-3.5" />
                      {item.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.date}
                    </span>
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground transition-colors group-hover:text-primary">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Fenêtre plein écran au clic sur une carte */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-xl border border-border bg-card shadow-2xl"
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-background/90 p-2 text-foreground shadow hover:bg-background"
              aria-label="Fermer"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selectedItem.image}
              alt={selectedItem.title}
              className="max-h-[65vh] w-full object-contain bg-black"
            />
            <div className="p-6">
              <div className="mb-1 text-sm font-medium text-primary">
                {selectedItem.location} — {selectedItem.date}
              </div>
              <h3 className="mb-2 text-2xl font-bold text-foreground">{selectedItem.title}</h3>
              {selectedItem.description && (
                <p className="text-muted-foreground">{selectedItem.description}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
