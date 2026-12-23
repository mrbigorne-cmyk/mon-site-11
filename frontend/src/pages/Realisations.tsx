import { useGetNoRealisationsContent } from '../hooks/useQueries';
import { Loader2 } from 'lucide-react';

export default function Realisations() {
  const { data: content, isLoading } = useGetNoRealisationsContent();

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
            Nos Réalisations
          </h1>
        </div>

        {/* Description */}
        {content?.description && (
          <div className="mx-auto mb-12 max-w-3xl">
            <p className="whitespace-pre-wrap text-lg text-muted-foreground">
              {content.description}
            </p>
          </div>
        )}

        {/* Images Gallery */}
        {content?.images && content.images.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {content.images.map((image) => (
              <div
                key={image.id}
                className="group overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-all hover:shadow-lg"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={image.url}
                    alt={image.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {(!content?.description && (!content?.images || content.images.length === 0)) && (
          <div className="py-16 text-center">
            <p className="text-lg text-muted-foreground">
              Le contenu de cette page sera bientôt disponible.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
