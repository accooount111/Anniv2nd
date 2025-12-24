import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";

// Shared Types
type Page = z.infer<typeof api.pages.get.responses[200]>;
type InsertPage = z.infer<typeof api.pages.create.input>;

export function usePages() {
  return useQuery({
    queryKey: [api.pages.list.path],
    queryFn: async () => {
      const res = await fetch(api.pages.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch pages");
      const data = await res.json();
      return api.pages.list.responses[200].parse(data);
    },
  });
}

export function usePage(id: number) {
  return useQuery({
    queryKey: [api.pages.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.pages.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch page");
      const data = await res.json();
      return api.pages.get.responses[200].parse(data);
    },
  });
}

export function useCreatePage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (page: InsertPage) => {
      const validated = api.pages.create.input.parse(page);
      const res = await fetch(api.pages.create.path, {
        method: api.pages.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.pages.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create page");
      }
      return api.pages.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.pages.list.path] });
    },
  });
}

export function useUpdatePage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & Partial<InsertPage>) => {
      const validated = api.pages.update.input.parse(updates);
      const url = buildUrl(api.pages.update.path, { id });
      const res = await fetch(url, {
        method: api.pages.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.pages.update.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to update page");
      }
      return api.pages.update.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.pages.list.path] });
    },
  });
}

export function useDeletePage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.pages.delete.path, { id });
      const res = await fetch(url, {
        method: api.pages.delete.method,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to delete page");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.pages.list.path] });
    },
  });
}
