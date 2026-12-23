import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export interface VisibilitySettings {
  realisations: boolean;
  contact: boolean;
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
      if (!res.ok) {
        throw new Error('Mot de passe incorrect');
      }
      return await res.json();
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['pageVisibility'], data);
    },
  });
}

export function useIncrementVisits() {
  return useMutation({ mutationFn: async () => null });
}

export function useGetTotalVisits() {
  return useQuery({ queryKey: ['totalVisits'], queryFn: async () => 0 });
}

export function useGetRealisations() {
  return useQuery({ queryKey: ['realisations'], queryFn: async () => [] });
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

export function useAddRealisation() {
  return useMutation({ mutationFn: async () => null });
}

export function useDeleteRealisation() {
  return useMutation({ mutationFn: async () => null });
}

export function useSubmitQuoteRequest() {
  return useMutation({ mutationFn: async () => null });
}

export function useGetQuoteRequests() {
  return useQuery({ queryKey: ['quoteRequests'], queryFn: async () => [] });
}

export function useUpdateQuoteStatus() {
  return useMutation({ mutationFn: async () => null });
}
