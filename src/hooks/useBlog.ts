import { getBlogByIdApi } from "@/services/ApiBlogs";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";

export function useBlog() {
  const { blogId } = useParams();

  const { data, isLoading, isPending } = useQuery({
    queryKey: ["blog", blogId],
    queryFn: () => getBlogByIdApi(blogId as string),
    enabled: !!blogId,
  });

  const blog = data ?? {};

  return { blog, isLoading, isPending };
}
