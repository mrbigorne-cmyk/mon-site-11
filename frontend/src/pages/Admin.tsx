import { useState, useEffect } from 'react';
import {
  usePageVisibility,
  useUpdateVisibility,
  useGetRealisations,
  useAddRealisation,
  useDeleteRealisation,
  useGetSiteStats,
  useResetSiteStats,
  useGetQuoteRequests,
  useUpdateQuoteStatus,
  useDeleteQuoteRequest,
} from '../hooks/useQueries';
import {
  Lock,
  CheckCircle2,
  AlertCircle,
  ImagePlus,
  Trash2,
  BarChart3,
  RotateCcw,
  Inbox,
  Phone,
  Mail,
} from 'lucide-react';

function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxWidth = 1200;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Erreur canvas'));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = reject;
      img.src = event.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function Admin() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  const { data: visibility, isLoading } = usePageVisibility();
  const updateVisibility = useUpdateVisibility();
  const { data: realisations = [] } = useGetRealisations();
  const addRealisation = useAddRealisation();
  const deleteRealisation = useDeleteRealisation();
  const { data: stats } = useGetSiteStats(password, isAuthenticated);
  const resetStats = useResetSiteStats();
  const { data: messages = [] } = useGetQuoteRequests(password, isAuthenticated);
  const updateQuoteStatus = useUpdateQuoteStatus();
  const deleteQuoteRequest = useDeleteQuoteRequest();

  const [realisationsVisible, setRealisationsVisible] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('Velaux');
  const [description, setDescription] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (visibility) {
      setRealisationsVisible(visibility.realisations);
      setContactVisible(visibility.contact);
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
      realisations: field === 'realisations' ? value : realisationsVisible,
      contact: field === 'contact' ? value : contactVisible,
    };
    setRealisationsVisible(next.realisations);
    setContactVisible(next.contact);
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

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImage(file);
      setImagePreview(compressed);
    } catch {
      setErrorMsg('Impossible de lire cette image.');
    }
  };

  const handlePublishPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imagePreview || !title.trim()) {
      setErrorMsg('Veuillez choisir une photo et indiquer un titre.');
      return;
    }
    setUploading(true);
    setErrorMsg('');
    try {
      await addRealisation.mutateAsync({
        item: { title, location, description, image: imagePreview },
        password,
      });
      setTitle('');
      setDescription('');
      setImagePreview('');
      setSavedMsg('Photo de chantier publiée !');
      setTimeout(() => setSavedMsg(''), 3000);
    } catch {
      setErrorMsg('Erreur lors de la publication.');
    } finally {
      setUploading(false);
    }
  };

  const handleDeletePhoto = async (id: string) => {
    try {
      await deleteRealisation.mutateAsync({ id, password });
      setSavedMsg('Photo supprimée.');
      setTimeout(() => setSavedMsg(''), 3000);
    } catch {
      setErrorMsg('Erreur lors de la suppression.');
    }
  };

  const handleResetStats = async () => {
    try {
      await resetStats.mutateAsync(password);
      setSavedMsg('Compteurs remis à zéro.');
      setTimeout(() => setSavedMsg(''), 3000);
    } catch {
      setErrorMsg('Erreur lors de la remise à zéro.');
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
          {errorMsg && <p className="mb-3 text-center text-sm text-destructive">{errorMsg}</p>}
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
    <div className="container mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-2 text-2xl font-bold">Gestion du site BIGELEC</h1>
      <p className="mb-8 text-sm text-muted-foreground">
        Suivez votre audience, gérez vos messages clients et publiez vos chantiers.
      </p>

      {savedMsg && (
        <div className="mb-6 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700">
          <CheckCircle2 className="h-5 w-5" />
          <span>{savedMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="mb-6 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="h-5 w-5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Boîte de réception des demandes de devis */}
      <div className="mb-10 rounded-xl border border-border bg-card p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary">
            <Inbox className="h-5 w-5" />
            <h2 className="text-lg font-bold text-foreground">
              Demandes de devis ({messages.length})
            </h2>
          </div>
          <span className="text-xs text-muted-foreground">+ Copie envoyée sur contact@bigelec.fr</span>
        </div>

        {messages.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Aucune demande de devis reçue pour le moment.
          </p>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className="rounded-lg border border-border bg-background p-4"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-foreground">{msg.name}</span>
                    <span className="ml-2 text-xs text-muted-foreground">{msg.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuoteStatus.mutate({
                          id: msg.id,
                          status: msg.status === 'Nouveau' ? 'Traité' : 'Nouveau',
                          password,
                        })
                      }
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        msg.status === 'Nouveau'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {msg.status}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteQuoteRequest.mutate({ id: msg.id, password })}
                      className="text-destructive hover:opacity-75"
                      title="Supprimer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mb-2 flex flex-wrap gap-4 text-xs">
                  <a
                    href={`tel:${msg.phone}`}
                    className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {msg.phone}
                  </a>
                  <a
                    href={`mailto:${msg.email}`}
                    className="inline-flex items-center gap-1 text-muted-foreground hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {msg.email}
                  </a>
                </div>

                <p className="whitespace-pre-line rounded bg-muted/40 p-3 text-sm text-foreground">
                  {msg.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tableau de bord Statistiques */}
      <div className="mb-10 rounded-xl border border-border bg-card p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary">
            <BarChart3 className="h-5 w-5" />
            <h2 className="text-lg font-bold text-foreground">Statistiques & Origine du trafic</h2>
          </div>
          <button
            type="button"
            onClick={handleResetStats}
            className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground hover:bg-muted"
            title="Remettre les compteurs à zéro"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Réinitialiser
          </button>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-4">
          <div className="rounded-lg bg-muted/50 p-4 text-center">
            <div className="text-3xl font-bold text-primary">{stats?.visits ?? 0}</div>
            <div className="text-xs text-muted-foreground">Visites totales</div>
          </div>
          <div className="rounded-lg bg-muted/50 p-4 text-center">
            <div className="text-3xl font-bold text-accent">{stats?.devisClicks ?? 0}</div>
            <div className="text-xs text-muted-foreground">Clics sur « Devis »</div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Sources des visiteurs
          </div>
          {(['Google', 'Bing / IA', 'Réseaux', 'Direct'] as const).map((source) => {
            const count = stats?.sources?.[source] ?? 0;
            const total = stats?.visits || 1;
            const pct = stats?.visits ? Math.round((count / total) * 100) : 0;
            return (
              <div key={source} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>{source}</span>
                  <span className="font-medium">
                    {count} ({pct}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interrupteurs d'affichage */}
      {isLoading ? (
        <p>Chargement...</p>
      ) : (
        <div className="mb-10 space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-border bg-card p-5">
            <div>
              <h2 className="font-semibold">Onglet « Nos réalisations »</h2>
              <p className="text-sm text-muted-foreground">
                {realisationsVisible ? 'Visible par les visiteurs' : 'Masqué sur le site'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleToggle('realisations', !realisationsVisible)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                realisationsVisible ? 'bg-green-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  realisationsVisible ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-border bg-card p-5">
            <div>
              <h2 className="font-semibold">Onglet « Contact / Devis »</h2>
              <p className="text-sm text-muted-foreground">
                {contactVisible ? 'Visible par les visiteurs' : 'Masqué sur le site'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleToggle('contact', !contactVisible)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                contactVisible ? 'bg-green-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  contactVisible ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      )}

      {/* Formulaire d'ajout d'une photo de chantier */}
      <form
        onSubmit={handlePublishPhoto}
        className="mb-10 rounded-xl border border-border bg-card p-6 shadow-sm"
      >
        <div className="mb-4 flex items-center gap-2 text-primary">
          <ImagePlus className="h-5 w-5" />
          <h2 className="text-lg font-bold text-foreground">Publier une réalisation</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Photo du chantier</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full rounded-lg border border-input bg-background p-2 text-sm"
            />
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Aperçu"
                className="mt-3 max-h-48 rounded-lg border border-border object-cover"
              />
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Titre du chantier</label>
              <input
                type="text"
                placeholder="Ex : Rénovation tableau électrique"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Ville</label>
              <input
                type="text"
                placeholder="Ex : Velaux"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Description (optionnel)</label>
            <textarea
              rows={2}
              placeholder="Ex : Mise aux normes NF C 15-100 et pose de protections différentielles."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={uploading}
            className="w-full rounded-lg bg-primary py-2.5 font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            {uploading ? 'Publication en cours...' : 'Publier sur le site'}
          </button>
        </div>
      </form>

      {/* Liste des photos déjà publiées */}
      {realisations.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold">Photos publiées ({realisations.length})</h3>
          {realisations.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-lg border border-border bg-card p-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-14 w-14 rounded object-cover"
                />
                <div>
                  <div className="font-medium">{item.title}</div>
                  <div className="text-xs text-muted-foreground">
                    {item.location} — {item.date}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleDeletePhoto(item.id)}
                className="rounded-lg p-2 text-destructive hover:bg-destructive/10"
                title="Supprimer"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
