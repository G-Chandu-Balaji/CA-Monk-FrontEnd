import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useCreateBlog } from "@/hooks/useCreateBlog";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { PlusSquare } from "lucide-react";

type BlogFormData = {
  title: string;
  description: string;
  content: string;
  category: string;
  coverImage: string;
};
type APIError = { message: string };

export default function CreatePost() {
  const { register, handleSubmit, reset } = useForm<BlogFormData>();
  const navigate = useNavigate();
  const { createBlog, isPending } = useCreateBlog();

  const onSubmit = (data: BlogFormData) => {
    const blogData = {
      id: crypto.randomUUID(),
      title: data.title,
      category: data.category.split(",").map((c) => c.trim()),
      description: data.description,
      date: new Date().toISOString(),
      coverImage: data.coverImage,
      content: data.content,
    };

    createBlog(blogData, {
      onSuccess: () => {
        reset();
        toast.success("Blog posted successfully! 🎉");
        navigate("/");
      },
      onError: (error: APIError) => {
        toast.error(error?.message || "Failed to post blog ❌");
      },
    });
  };

  return (
    <div className="min-h-screen w-full   backdrop-blur-sm flex items-center justify-center py-6 sm:py-12 px-3 sm:px-6">
      {/* Form Container — White for readability */}
      <div className="w-full max-w-4xl  border-1  rounded-2xl shadow-lg p-5 sm:p-10">
        {/* Heading */}
        <h2 className="text-lg sm:text-2xl lg:text-4xl font-bold mb-8 bg-gradient-to-r from-gray-900 via-gray-500 to-gray-900    bg-clip-text text-transparent">
          Create New Blog
        </h2>

        {/* Form */}
        <form
          className="space-y-3 sm:space-y-6"
          onSubmit={handleSubmit(onSubmit)}
        >
          {/* Title */}
          <div className="flex flex-col gap-1 sm:gap-2">
            <Label
              htmlFor="title"
              className="text-gray-700 text-sm sm:text-lg font-medium"
            >
              Title
            </Label>
            <Input
              id="title"
              placeholder="Enter blog title"
              {...register("title", { required: true })}
              className="text-sm sm:text-lg p-3"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2">
            <Label
              htmlFor="description"
              className="text-gray-700 text-sm sm:text-lg font-medium"
            >
              Description
            </Label>
            <Textarea
              id="description"
              placeholder="Short summary of the blog"
              {...register("description", { required: true })}
              className="text-sm sm:text-lg p-3"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-2">
            <Label
              htmlFor="content"
              className="text-gray-700 text-sm sm:text-lg font-medium"
            >
              Content
            </Label>
            <Textarea
              id="content"
              placeholder="Full content of the blog"
              {...register("content", { required: true })}
              className="h-64 text-sm sm:text-lg p-3"
            />
          </div>

          {/* Category */}
          <div className="flex flex-col gap-2">
            <Label
              htmlFor="category"
              className="text-gray-700 text-sm sm:text-lg font-medium"
            >
              Category
            </Label>
            <Input
              id="category"
              placeholder="e.g., FINANCE, TECH, CAREER"
              {...register("category", { required: true })}
              className="text-sm sm:text-lg p-3"
            />
          </div>

          {/* Cover Image */}
          <div className="flex flex-col gap-2">
            <Label
              htmlFor="coverImage"
              className="text-gray-700 text-sm sm:text-lg font-medium"
            >
              Cover Image URL
            </Label>
            <Input
              id="coverImage"
              placeholder="Enter image URL"
              {...register("coverImage", { required: true })}
              className="text-sm sm:text-lg p-3"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <Button
              type="submit"
              disabled={isPending}
              className="flex items-center gap-2 px-6 py-3 font-semibold bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900  text-white rounded-lg shadow hover:brightness-140 transition"
            >
              <PlusSquare className="w-5 h-5" />
              {isPending ? "Posting..." : "Post Blog"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
