import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export interface VisibilitySettings {
  realisations: boolean;
  contact: boolean;
}

export interface RealisationItem {
  id: string;
  title: string;
  location: string;
  description: string;
  image: string;
  date: string;
}

export interface ContactMessageItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  date: string;
  status: string;
}

export interface SiteStats {
  visits: number;
  devisClicks: number;
  sources: {
    Google: number;
    'Bing / IA': number;
    Réseaux: number;
    Direct: number;
  };
}

export function usePageVisibility() {
  return useQuery<VisibilitySettings>({
    queryKey: ['pageVisibility'],
    queryFn: async () => {
      try {
        const res = await fetch('/api/visibility');
        if (!res.ok) return { realisations: false, contact: false };
        return await res.json();
      } catch {
        return { realisations: false, contact: false };
      }
    },
    staleTime: 1000 * 30,
  });
}

export function useUpdateVisibility() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      settings,
      password,
    }: {
      settings: VisibilitySettings;
      password: string;
    }) => {
      const res = await fetch('/api/visibility', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${password}`,
        },
        body: JSON.stringify(settings),
      });
      if (!res.ok) throw new Error('Mot de passe incorrect');
      return await res.json();
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['pageVisibility'], data);
    },
  });
}

export function useGetRealisations() {
  return useQuery<RealisationItem[]>({
    queryKey: ['realisations'],
    queryFn: async () => {
      try {
        const res = await fetch('/api/realisations');
        if (!res.ok) return [];
        return await res.json();
      } catch {
        return [];
      }
    },
  });
}

export function useAddRealisation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      item,
      password,
    }: {
      item: { title: string; location: string; description: string; image: string };
      password: string;
    }) => {
      const res = await fetch('/api/realisations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${password}`,
        },
        body: JSON.stringify(item),
      });
      if (!res.ok) throw new Error('Erreur lors de la publication');
      return await res.json();
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['realisations'], data);
    },
  });
}

export function useDeleteRealisation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, password }: { id: string; password: string }) => {
      const res = await fetch(`/api/realisations?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${password}` },
      });
      if (!res.ok) throw new Error('Erreur lors de la suppression');
      return await res.json();
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['realisations'], data);
    },
  });
}

export function useGetQuoteRequests(password?: string, enabled = false) {
  return useQuery<ContactMessageItem[]>({
    queryKey: ['quoteRequests'],
    enabled: Boolean(password) && enabled,
    queryFn: async () => {
      const res = await fetch('/api/messages', {
        headers: { Authorization: `Bearer ${password}` },
      });
      if (!res.ok) return [];
      return await res.json();
    },
  });
}

export function useUpdateQuoteStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status,
      password,
    }: {
      id: string;
      status: string;
      password: string;
    }) => {
      const res = await fetch('/api/messages', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${password}`,
        },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) throw new Error('Erreur statut');
      return await res.json();
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['quoteRequests'], data);
    },
  });
}

export function useDeleteQuoteRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, password }: { id: string; password: string }) => {
      const res = await fetch(`/api/messages?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${password}` },
      });
      if (!res.ok) throw new Error('Erreur suppression');
      return await res.json();
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['quoteRequests'], data);
    },
  });
}

export function useIncrementVisits() {
  return useMutation({
    mutationFn: async () => {
      if (sessionStorage.getItem('bigelec_visited')) return null;
      sessionStorage.setItem('bigelec_visited', '1');
      await fetch('/api/stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'visit', referrer: document.referrer }),
      });
      return null;
    },
  });
}

export function useTrackDevisClick() {
  return () => {
    fetch('/api/stats', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'devis' }),
    }).catch(() => {});
  };
}

export function useGetSiteStats(password: string, enabled: boolean) {
  return useQuery<SiteStats>({
    queryKey: ['siteStats'],
    enabled,
    queryFn: async () => {
      const res = await fetch('/api/stats', {
        headers: { Authorization: `Bearer ${password}` },
      });
      if (!res.ok) throw new Error('Erreur stats');
      return await res.json();
    },
  });
}

export function useResetSiteStats() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (password: string) => {
      const res = await fetch('/api/stats', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${password}`,
        },
        body: JSON.stringify({ type: 'reset' }),
      });
      if (!res.ok) throw new Error('Erreur reset');
      return await res.json();
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['siteStats'], data);
    },
  });
}

export function useGetNoRealisationsContent() {
  return useQuery({
    queryKey: ['noRealisationsContent'],
    queryFn: async () => ({
      title: 'Nos réalisations arrivent bientôt',
      description: 'Cette rubrique est en cours de préparation.',
    }),
  });
}

export function useGetTotalVisits() {
  return useQuery({ queryKey: ['totalVisits'], queryFn: async () => 0 });
}

export function useSubmitQuoteRequest() {
  return useMutation({ mutationFn: async () => null });
}
