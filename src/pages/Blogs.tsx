import { Spinner } from "@/components/ui/spinner";
import { useBlogs } from "@/hooks/useBlogs";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Calendar, FileText, Layers, PlusSquare } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";

type Blog = {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string[];
  coverImage: string;
  date: string;
};

function Blogs() {
  const { blogs, isFetching } = useBlogs();
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  const navigate = useNavigate();

  if (!selectedBlog && blogs && blogs.length > 0) {
    // ✅ only set the first blog once
    setSelectedBlog(blogs[0]);
  }

  if (isFetching) return <Spinner />;

  return (
    <div className="h-screen flex flex-col">
      {/* ===== TOP HEADER ===== */}
      <div className="flex items-center justify-between px-8 py-4 border-b bg-background/80 backdrop-blur-sm">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent">
          CA Monk
        </h1>

        <button
          onClick={() => navigate("/create")}
          className="flex items-center gap-1 justify-center   px-2 sm:px-4 py-2
                 bg-gradient-to-r from-gray-900 via-gray-700 to-gray-700
                 text-white rounded-lg shadow hover:brightness-140 transition text-md sm:text-xl"
        >
          <PlusSquare className="w-4 sm:w-6 h-4 sm:h-6" />
          Create Blog
        </button>
      </div>

      <div className=" grid grid-cols-1 lg:grid-cols-3 gap-6  p-6">
        {/* LEFT PANEL — BLOG LIST */}
        <Card className="lg:col-span-1 h-full ">
          <CardHeader className="border-b">
            <div className="flex items-center gap-2 text-lg font-semibold">
              <Layers className="w-5 h-5 text-primary" />
              Blogs
            </div>
          </CardHeader>

          <ScrollArea
            className={`flex-1 max-h-[calc(3*7rem)] lg:max-h-[100vh]`}
          >
            <CardContent className="space-y-4 pt-4">
              {blogs.map((blog: Blog) => (
                <div
                  key={blog.id}
                  onClick={() => setSelectedBlog(blog)}
                  className={`cursor-pointer rounded-lg border p-4 transition hover:bg-muted ${
                    selectedBlog?.id === blog.id
                      ? "bg-muted border-primary"
                      : ""
                  }`}
                >
                  <div className="flex flex-wrap gap-2 mb-2">
                    {blog.category.map((cat: string) => (
                      <Badge key={cat} variant="secondary">
                        {cat}
                      </Badge>
                    ))}
                  </div>

                  <h3 className="font-semibold leading-tight mb-1">
                    {blog.title}
                  </h3>

                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {blog.description}
                  </p>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-3">
                    <Calendar className="w-4 h-4" />
                    {new Date(blog.date).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </CardContent>
          </ScrollArea>
        </Card>

        {/* RIGHT PANEL — BLOG DETAIL */}
        <div className=" lg:col-span-2   h-full overflow-hidden bg-muted/20  rounded-lg ">
          {selectedBlog ? (
            <>
              {/* ===== Header (FULL WIDTH) ===== */}
              <header className="border-b bg-background/80 px-5 sm:px-10 py-6 sm:py-12  space-y-5 bg-gray-200 rounded-lg sm:rounded-2xl">
                {/* Categories */}
                <div className="flex flex-wrap gap-3">
                  {selectedBlog.category.map((cat: string) => (
                    <Badge
                      key={cat}
                      variant="secondary"
                      className="text-xs sm:text-sm px-1 sm:px-3 py-.5 sn:py-1"
                    >
                      {cat}
                    </Badge>
                  ))}
                </div>

                {/* Title */}
                <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight ">
                  {selectedBlog.title}
                </h1>

                {/* Date */}
                <div className="flex items-center gap-2 text-xs sm:text-base text-muted-foreground">
                  <Calendar className="w-5 h-5" />
                  {new Date(selectedBlog.date).toLocaleDateString()}
                </div>
              </header>

              {/* ===== Content (FULL WIDTH) ===== */}
              <ScrollArea className="h-full">
                <main className="px-1 sm:px-5 md:px-3 py-6 sm:py-12 space-y-7 sm:space-y-14">
                  {/* Cover Image */}
                  <img
                    src={selectedBlog.coverImage}
                    alt={selectedBlog.title}
                    className="w-full h-14rem sm:h-[28rem]  object-cover rounded-2xl bg-muted"
                  />

                  {/* Article */}
                  <article className="space-y-3 sm:space-y-6">
                    <div className="flex items-center gap-1 sm:gap-3 font-semibold text-sm sm:text-xl font-sans">
                      <FileText className="w-3 h-3 sm:w-6 sm:h-6 text-muted-foreground" />
                      Article
                    </div>
                    <hr className="border-gray-700" />
                    {/* Paragraph blocks */}
                    {selectedBlog.content
                      .split("\n\n")
                      .map((para: string, i: number) => (
                        <div
                          key={i}
                          className="bg-background/70 rounded-2xl px-1 sm:px-5"
                        >
                          <p className=" text-xs lg:text-xl leading-relaxed text-foreground/90">
                            {para}
                          </p>
                        </div>
                      ))}
                  </article>
                </main>
              </ScrollArea>
            </>
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              Select a blog to read
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Blogs;
