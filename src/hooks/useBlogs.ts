import { getAllBlogsApi } from "@/services/ApiBlogs";
import { useQuery } from "@tanstack/react-query";

export function useBlogs() {
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["blogs"],
    queryFn: getAllBlogsApi,
  });

  const blogs = data ?? [];

  return { blogs, isLoading, isFetching };
}
