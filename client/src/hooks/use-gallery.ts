import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { buildUrl } from "@shared/routes";
import type { GalleryItem, InsertGalleryItem } from "@shared/schema";

export function useGallery() {
  return useQuery({
    queryKey: ["gallery"],
    queryFn: async () => {
      const response = await fetch(api.gallery.list.path);
      if (!response.ok) throw new Error("Failed to fetch gallery");
      return response.json() as Promise<GalleryItem[]>;
    },
  });
}

export function useCreateGalleryItem() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (item: InsertGalleryItem) => {
      const response = await fetch(api.gallery.create.path, {
        method: api.gallery.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });
      if (!response.ok) throw new Error("Failed to create gallery item");
      return response.json() as Promise<GalleryItem>;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gallery"] });
    },
  });
}

export function useDeleteGalleryItem() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      const response = await fetch(buildUrl(api.gallery.delete.path, { id }), {
        method: api.gallery.delete.method,
      });
      if (!response.ok) throw new Error("Failed to delete gallery item");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gallery"] });
    },
  });
}
