import { useState } from "react";
import { Button } from "@/app/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { Moon, Sun } from "lucide-react";

interface HeaderProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export function Header({ isDark, toggleTheme }: HeaderProps) {
  const navigate = useNavigate();
  const [blogId, setBlogId] = useState("");

  const handleGetBlog = () => {
    if (blogId.trim()) {
      navigate(`/blog/${blogId.trim()}`);
      setBlogId("");
    }
  };

  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-indigo-600">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8 2L3 6H6V12H10V6H13L8 2Z"
                  fill="white"
                />
              </svg>
            </div>
            <span className="font-semibold text-card-foreground">CA MONK</span>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link to="/create-blog" className="hover:text-card-foreground">Create Blog</Link>
            <Link to="/" className="hover:text-card-foreground">View Blogs</Link>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Blog ID"
                value={blogId}
                onChange={(e) => setBlogId(e.target.value)}
                className="px-2 py-1 text-xs border border-border rounded bg-background text-card-foreground focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <Button
                onClick={handleGetBlog}
                className="text-xs px-2 py-1 bg-indigo-600 hover:bg-indigo-700"
              >
                Get Blog
              </Button>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={toggleTheme}
            className="bg-muted hover:bg-muted-foreground p-2"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            Profile
          </Button>
        </div>
      </div>
    </header>
  );
}