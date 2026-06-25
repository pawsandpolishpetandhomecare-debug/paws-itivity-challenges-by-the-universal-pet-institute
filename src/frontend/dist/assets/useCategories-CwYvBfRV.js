import { d as createLucideIcon, e as useActor, f as useQuery, v as useQueryClient, w as useMutation, x as ue, h as createActor } from "./index-BrEJeryy.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", __iconNode);
function getActorMethods(actor) {
  return {
    listCategories: actor.listCategories,
    listActiveCategories: actor.listActiveCategories,
    getCategory: actor.getCategory,
    createCategory: actor.createCategory,
    updateCategory: actor.updateCategory,
    deleteCategory: actor.deleteCategory
  };
}
function useListCategories() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      const methods = getActorMethods(actor);
      return methods.listCategories();
    },
    enabled: !!actor && !isFetching
  });
}
function useListActiveCategories() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["categories", "active"],
    queryFn: async () => {
      if (!actor) return [];
      const methods = getActorMethods(actor);
      return methods.listActiveCategories();
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateCategory() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      description,
      icon,
      color
    }) => {
      if (!actor) throw new Error("Actor not available");
      const methods = getActorMethods(actor);
      return methods.createCategory(
        name,
        description,
        icon || null,
        color || null
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      ue.success("Category created successfully");
    },
    onError: (error) => {
      ue.error(error.message || "Failed to create category");
    }
  });
}
function useUpdateCategory() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      name,
      description,
      icon,
      color,
      isActive
    }) => {
      if (!actor) throw new Error("Actor not available");
      const methods = getActorMethods(actor);
      return methods.updateCategory(
        id,
        name,
        description,
        icon || null,
        color || null,
        isActive
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      ue.success("Category updated successfully");
    },
    onError: (error) => {
      ue.error(error.message || "Failed to update category");
    }
  });
}
function useDeleteCategory() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      const methods = getActorMethods(actor);
      return methods.deleteCategory(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      ue.success("Category deleted");
    },
    onError: (error) => {
      ue.error(error.message || "Failed to delete category");
    }
  });
}
export {
  Layers as L,
  useListCategories as a,
  useCreateCategory as b,
  useUpdateCategory as c,
  useDeleteCategory as d,
  useListActiveCategories as u
};
