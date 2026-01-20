import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Share2, ThumbsUp, MessageSquare } from "lucide-react";
import { Button } from "./button";

interface Blog {
  id: string;
  title: string;
  category: string[];
  description: string;
  date: string;
  coverImage: string;
  content: string;
}

function getCategoryIcon(category: string): string {
  const icons: { [key: string]: string } = {
    FINANCE: "💰",
    CAREER: "👔",
    REGULATIONS: "⚖️",
    SKILLS: "🎯",
    TECHNOLOGY: "💻",
  };
  return icons[category] || "📄";
}

function calculateTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
  return `${Math.ceil(diffDays / 30)} months ago`;
}

export function BlogDetail() {
  const { id } = useParams<{ id: string }>();

  const { data: blog, isLoading: loading, error } = useQuery({
    queryKey: ['blog', id],
    queryFn: () => {
      if (!id) throw new Error('No ID');
      return fetch(`http://localhost:3001/blogs/${id}`).then(res => {
        if (!res.ok) throw new Error('Blog not found');
        return res.json();
      });
    },
    enabled: !!id,
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-muted-foreground">Loading...</div>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-destructive">{error ? (error as Error).message : 'Blog not found'}</div>
        </div>
      </div>
    );
  }

  const category = blog.category[0] || "GENERAL";
  const categoryIcon = getCategoryIcon(category);
  const timeAgo = calculateTimeAgo(blog.date);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-6 py-12">
          <div className="rounded-lg bg-card shadow-sm overflow-hidden">
            {/* Featured Image */}
            <img
              src={blog.coverImage}
              alt={`${blog.title} illustration`}
              className="w-full h-64 object-cover"
            />

            {/* Article Header */}
            <div className="p-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="text-sm font-medium text-indigo-600 uppercase">{category}</span>
                <span className="text-sm text-muted-foreground">{timeAgo}</span>
              </div>

              <h1 className="mb-4 text-3xl font-bold text-card-foreground">
                {blog.title}
              </h1>

              <p className="mb-6 text-lg text-muted-foreground">
                {blog.description}
              </p>

              <Button className="mb-6 bg-indigo-600 hover:bg-indigo-700">
                <Share2 className="mr-2 h-4 w-4" />
                Share Article
              </Button>

              {/* Article Metadata */}
              <div className="mb-6 flex gap-8 border-b border-t border-border py-4">
                <div>
                  <div className="text-xs text-muted-foreground uppercase mb-1">Category</div>
                  <div className="text-sm font-medium text-card-foreground">{blog.category.join(", ")}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase mb-1">Date</div>
                  <div className="text-sm font-medium text-card-foreground">{new Date(blog.date).toLocaleDateString()}</div>
                </div>
              </div>

              {/* Article Content */}
              <div className="prose max-w-none">
                <p className="text-card-foreground leading-relaxed">{blog.content}</p>
              </div>

              {/* Author Section */}
              <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600"></div>
                  <div>
                    <div className="font-semibold text-card-foreground">Written by CA Monk</div>
                    <div className="text-sm text-muted-foreground">Content Creator</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-border hover:bg-muted">
                    <ThumbsUp className="h-5 w-5 text-muted-foreground" />
                  </button>
                  <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-border hover:bg-muted">
                    <MessageSquare className="h-5 w-5 text-muted-foreground" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}