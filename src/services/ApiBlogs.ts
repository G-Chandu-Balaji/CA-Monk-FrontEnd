const BASE_URL = "http://localhost:3001/blogs";

// GET /blogs → Get all blogs
export const getAllBlogsApi = async () => {
  const res = await fetch(`${BASE_URL}`);

  if (!res.ok) {
    throw new Error("Failed to fetch blogs");
  }

  return await res.json();
};

// GET /blogs/:id → Get blog by ID
export const getBlogByIdApi = async (id: string) => {
  const res = await fetch(`${BASE_URL}/${id}`);

  if (!res.ok) {
    throw new Error("Failed to fetch blog details");
  }

  return await res.json();
};

// POST /blogs → Create new blog
export const createBlogApi = async (formData: {
  title: string;
  content: string;
  author?: string;
}) => {
  const res = await fetch(`${BASE_URL}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to create blog");
  }

  return data;
};
