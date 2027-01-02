import { useQuery } from "@tanstack/react-query";
import { apiFetch, type PublicBootstrapDTO, type PostDTO } from "@/lib/api";

export const CMS_BOOTSTRAP_KEY = ["cms", "public", "bootstrap"] as const;

export function useCmsBootstrap() {
  return useQuery({
    queryKey: CMS_BOOTSTRAP_KEY,
    queryFn: () => apiFetch<PublicBootstrapDTO>("/public/bootstrap"),
    staleTime: 30_000,
    retry: 1,
  });
}

export function usePublicPosts() {
  return useQuery({
    queryKey: ["cms", "public", "posts"],
    queryFn: () => apiFetch<PostDTO[]>("/public/posts"),
    staleTime: 60_000,
    retry: 1,
  });
}
