import { useState, useEffect } from 'react';
import { usePageVisibility, useUpdateVisibility } from '../hooks/useQueries';
import { Lock, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Admin() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  const { data: visibility, isLoading } = usePageVisibility();
  const updateVisibility = useUpdateVisibility();

  const [realisations, setRealisations] = useState(false);
  const [contact, setContact] = useState(false);

  useEffect(() => {
    if (visibility) {
      setRealisations(visibility.realisations);
      setContact(visibility.contact);
    }
  }, [visibility]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '1109') {
      setIsAuthenticated(true);
      setErrorMsg('');
    } else {
      setErrorMsg('Mot de passe incorrect');
    }
  };

  const handleToggle = async (field: 'realisations' | 'contact', value: boolean) => {
    const next = {
      realisations: field === 'realisations' ? value : realisations,
      contact: field === 'contact' ? value : contact,
    };
    setRealisations(next.realisations);
    setContact(next.contact);
    setSavedMsg('');
    setErrorMsg('');

    try {
      await updateVisibility.mutateAsync({ settings: next, password });
      setSavedMsg('Modification enregistrée sur le site !');
      setTimeout(() => setSavedMsg(''), 3000);
    } catch {
      setErrorMsg('Erreur lors de la sauvegarde.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto flex min-h-[60vh] items-center justify-center px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-xl border border-border bg-card p-6 shadow-sm"
        >
          <div className="mb-4 flex items-center justify-center gap-2 text-primary">
            <Lock className="h-6 w-6" />
            <h1 className="text-xl font-bold">Accès Administration</h1>
          </div>
          <input
            type="password"
            placeholder="Code d'accès"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mb-4 w-full rounded-lg border border-input bg-background px-4 py-2 text-center text-lg tracking-widest"
          />
          {errorMsg && (
            <p className="mb-3 text-center text-sm text-destructive">{errorMsg}</p>
          )}
          <button
            type="submit"
            className="w-full rounded-lg bg-primary py-2.5 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Déverrouiller
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-xl px-4 py-12">
      <h1 className="mb-2 text-2xl font-bold">Gestion des onglets BIGELEC</h1>
      <p className="mb-8 text-sm text-muted-foreground">
        Activez ou désactivez l'affichage des rubriques dans le menu du site en temps réel.
      </p>

      {isLoading ? (
        <p>Chargement...</p>
      ) : (
        <div className="space-y-4">
          {/* Interrupteur Nos réalisations */}
          <div className="flex items-center justify-between rounded-xl border border-border bg-card p-5">
            <div>
              <h2 className="font-semibold">Onglet « Nos réalisations »</h2>
              <p className="text-sm text-muted-foreground">
                {realisations ? 'Visible par les visiteurs' : 'Masqué sur le site'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleToggle('realisations', !realisations)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                realisations ? 'bg-green-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  realisations ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Interrupteur Contact */}
          <div className="flex items-center justify-between rounded-xl border border-border bg-card p-5">
            <div>
              <h2 className="font-semibold">Onglet « Contact / Devis »</h2>
              <p className="text-sm text-muted-foreground">
                {contact ? 'Visible par les visiteurs' : 'Masqué sur le site'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleToggle('contact', !contact)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                contact ? 'bg-green-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  contact ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      )}

      {savedMsg && (
        <div className="mt-6 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700">
          <CheckCircle2 className="h-5 w-5" />
          <span>{savedMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="mt-6 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="h-5 w-5" />
          <span>{errorMsg}</span>
        </div>
      )}
    </div>
  );
}
