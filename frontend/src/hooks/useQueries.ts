import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ImageMetaData, NoRealisationsContent } from '../backend';

// Query to get page visibility status
export function usePageVisibility() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['pageVisibility'],
    queryFn: async () => {
      if (!actor) return true;
      const result = await actor.isNoRealisationsPageVisible();
      return result;
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });
}

// Mutation to toggle page visibility
export function useTogglePageVisibility() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      const newState = await actor.toggleNoRealisationsPageVisibility();
      return newState;
    },
    onSuccess: (newState) => {
      // Immediately update the cache with the new state
      queryClient.setQueryData(['pageVisibility'], newState);
      // Also invalidate to ensure consistency
      queryClient.invalidateQueries({ queryKey: ['pageVisibility'] });
      queryClient.invalidateQueries({ queryKey: ['realisationsContent'] });
    },
  });
}

// Mutation to set page visibility
export function useSetPageVisibility() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (visible: boolean) => {
      if (!actor) throw new Error('Actor not initialized');
      const newState = await actor.setNoRealisationsPageVisibility(visible);
      return newState;
    },
    onSuccess: (newState) => {
      // Immediately update the cache with the new state
      queryClient.setQueryData(['pageVisibility'], newState);
      // Also invalidate to ensure consistency
      queryClient.invalidateQueries({ queryKey: ['pageVisibility'] });
      queryClient.invalidateQueries({ queryKey: ['realisationsContent'] });
    },
  });
}

// Visit counter queries (admin only)
export function useGetVisits() {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['visits'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.getVisits();
    },
    enabled: !!actor && !isFetching,
  });
}

// Mutation to increment visits (public)
export function useIncrementVisits() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async () => {
      if (!actor) return;
      await actor.incrementVisits();
    },
  });
}

// Description queries (admin only)
export function useGetDescription() {
  const { actor, isFetching } = useActor();

  return useQuery<string>({
    queryKey: ['description'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.getDescription();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetDescription() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (description: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.setDescription(description);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['description'] });
      queryClient.invalidateQueries({ queryKey: ['realisationsContent'] });
    },
  });
}

// Image metadata queries (admin only)
export function useGetAllImagesMetaData() {
  const { actor, isFetching } = useActor();

  return useQuery<ImageMetaData[]>({
    queryKey: ['imagesMetaData'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.getAllImagesMetaData();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveImageMetaData() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (image: ImageMetaData) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.saveImageMetaData(image);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['imagesMetaData'] });
      queryClient.invalidateQueries({ queryKey: ['realisationsContent'] });
    },
  });
}

export function useDeleteImageMetaData() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.deleteImageMetaData(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['imagesMetaData'] });
      queryClient.invalidateQueries({ queryKey: ['realisationsContent'] });
    },
  });
}

// Public query for Realisations page content
export function useGetNoRealisationsContent() {
  const { actor, isFetching } = useActor();

  return useQuery<NoRealisationsContent>({
    queryKey: ['realisationsContent'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.getNoRealisationsContent();
    },
    enabled: !!actor && !isFetching,
  });
}
