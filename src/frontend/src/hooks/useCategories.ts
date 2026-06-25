import { createActor } from "@/backend";
import type { Category } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getActorMethods(actor: any) {
  return {
    listCategories: actor.listCategories as () => Promise<Category[]>,
    listActiveCategories: actor.listActiveCategories as () => Promise<
      Category[]
    >,
    getCategory: actor.getCategory as (id: bigint) => Promise<Category | null>,
    createCategory: actor.createCategory as (
      name: string,
      description: string,
      icon: string | null,
      color: string | null,
    ) => Promise<Category>,
    updateCategory: actor.updateCategory as (
      id: bigint,
      name: string,
      description: string,
      icon: string | null,
      color: string | null,
      isActive: boolean,
    ) => Promise<Category>,
    deleteCategory: actor.deleteCategory as (id: bigint) => Promise<boolean>,
  };
}

export function useListCategories() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      const methods = getActorMethods(actor);
      return methods.listCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListActiveCategories() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Category[]>({
    queryKey: ["categories", "active"],
    queryFn: async () => {
      if (!actor) return [];
      const methods = getActorMethods(actor);
      return methods.listActiveCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCategory(id: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Category | null>({
    queryKey: ["categories", id?.toString()],
    queryFn: async () => {
      if (!actor || !id) return null;
      const methods = getActorMethods(actor);
      return methods.getCategory(id);
    },
    enabled: !!actor && !!id && !isFetching,
  });
}

export function useCreateCategory() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      description,
      icon,
      color,
    }: {
      name: string;
      description: string;
      icon?: string;
      color?: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      const methods = getActorMethods(actor);
      return methods.createCategory(
        name,
        description,
        icon || null,
        color || null,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("Category created successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to create category");
    },
  });
}

export function useUpdateCategory() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      name,
      description,
      icon,
      color,
      isActive,
    }: {
      id: bigint;
      name: string;
      description: string;
      icon?: string;
      color?: string;
      isActive: boolean;
    }) => {
      if (!actor) throw new Error("Actor not available");
      const methods = getActorMethods(actor);
      return methods.updateCategory(
        id,
        name,
        description,
        icon || null,
        color || null,
        isActive,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("Category updated successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update category");
    },
  });
}

export function useDeleteCategory() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      const methods = getActorMethods(actor);
      return methods.deleteCategory(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("Category deleted");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to delete category");
    },
  });
}
