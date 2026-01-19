import { Route, Routes } from "react-router";
import "./App.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Spinner } from "./components/ui/spinner";
import Blogs from "./pages/Blogs";
import CreatePost from "./pages/CreateBlog";
import { Toaster } from "react-hot-toast";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#1f2937", // dark gray
            color: "#fff",
          },
          success: {
            iconTheme: {
              primary: "#22c55e",
              secondary: "#fff",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#fff",
            },
          },
        }}
      />
      <ReactQueryDevtools initialIsOpen={false} />
      <Routes>
        <Route path="/" element={<Blogs />} />
        <Route path="/create" element={<CreatePost />} />

        <Route path="*" element={<Spinner />} />
      </Routes>
    </QueryClientProvider>
  );
}

export default App;
