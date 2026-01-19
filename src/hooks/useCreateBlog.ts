import { createBlogApi } from "@/services/ApiBlogs";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateBlog() {
  const queryClient = useQueryClient();

  const { mutate: createBlog, isPending } = useMutation({
    mutationFn: createBlogApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
  });

  return { createBlog, isPending };
}
