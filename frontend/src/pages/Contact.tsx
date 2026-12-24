import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { usePageVisibility } from '../hooks/useQueries';
import { Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const { data: visibility } = usePageVisibility();
  const [formData, setFormData] = useState({
    name: '',
    _replyto: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  if (visibility && !visibility.contact) {
    return (
      <div className="container mx-auto flex min-h-[50vh] items-center justify-center px-4 py-16">
        <div className="max-w-md rounded-xl border border-border bg-card p-8 text-center">
          <h1 className="mb-2 text-2xl font-bold text-foreground">Rubrique en préparation</h1>
          <p className="text-muted-foreground">
            Le formulaire de contact sera disponible prochainement.
          </p>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShowSuccess(true);
    setIsSubmitting(true);

    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);

    try {
      await Promise.all([
        fetch('https://formspree.io/f/xlgnlbnw', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(formData),
        }),
        fetch('/api/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        }),
      ]);

      setFormData({ name: '', _replyto: '', phone: '', message: '' });
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">Contactez-Nous</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Une question ? Un projet ? N'hésitez pas à nous contacter, nous vous répondrons dans
            les plus brefs délais.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div>
              <h2 className="mb-6 text-2xl font-bold text-foreground">Nos Coordonnées</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Téléphone</div>
                    <a
                      href="tel:0624734313"
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      06 24 73 43 13
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">E-mail</div>
                    <a
                      href="mailto:contact@bigelec.fr"
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      contact@bigelec.fr
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Adresse</div>
                    <div className="text-muted-foreground">
                      1104 font de Laurent
                      <br />
                      Velaux, 13880
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-muted/30 p-6">
              <h3 className="mb-3 text-lg font-semibold text-foreground">Horaires d'Ouverture</h3>
              <div className="space-y-2 text-muted-foreground">
                <div className="flex justify-between">
                  <span>Lundi - Vendredi</span>
                  <span className="font-medium">8h00 - 18h00</span>
                </div>
                <div className="flex justify-between">
                  <span>Samedi</span>
                  <span className="font-medium">9h00 - 12h00</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimanche</span>
                  <span className="font-medium">Fermé</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-8">
            <h2 className="mb-6 text-2xl font-bold text-foreground">Envoyez-nous un Message</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">Nom complet *</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-2"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <Label htmlFor="_replyto">E-mail *</Label>
                <Input
                  id="_replyto"
                  name="_replyto"
                  type="email"
                  required
                  value={formData._replyto}
                  onChange={handleChange}
                  className="mt-2"
                  placeholder="votre@email.com"
                />
              </div>

              <div>
                <Label htmlFor="phone">Téléphone *</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="mt-2"
                  placeholder="06 12 34 56 78"
                />
              </div>

              <div>
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-2 min-h-[150px]"
                  placeholder="Décrivez votre projet ou votre demande..."
                />
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? 'Envoi en cours...' : 'Envoyer le Message'}
              </Button>

              {showSuccess && (
                <div
                  className="flex items-center gap-2 rounded-lg bg-primary/10 p-4 text-primary transition-opacity duration-500"
                  style={{
                    animation: 'fadeIn 0.3s ease-in, fadeOut 0.5s ease-out 2.5s forwards',
                  }}
                >
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-medium">Message envoyé !</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
