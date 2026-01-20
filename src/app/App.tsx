import { useState, useEffect, useMemo } from "react";
import { Moon, Sun } from "lucide-react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/app/components/ui/Header";
import { ArticleCard } from "@/app/components/ui/ArticleCard";
import { Footer } from "@/app/components/ui/Footer";
import { CreateBlog } from "@/app/components/ui/CreateBlog";
import { Share2, ThumbsUp, MessageSquare } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { BlogDetail } from "@/app/components/ui/BlogDetail";

interface Blog {
  id: string;
  title: string;
  category: string[];
  description: string;
  date: string;
  coverImage: string;
  content: string;
}

interface Article {
  id: string;
  category: string;
  categoryIcon: string;
  title: string;
  description: string;
  timeAgo: string;
  fullCategory: string;
  readTime: string;
  date: string;
  content: React.ReactNode;
  author: string;
  authorRole: string;
  image: string;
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

function HomePage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const filteredArticles = useMemo(() => {
    if (selectedCategory === "ALL") return articles;
    return articles.filter(article => article.category === selectedCategory);
  }, [articles, selectedCategory]);

  const categories = useMemo(() => {
    const cats = new Set<string>();
    articles.forEach(article => cats.add(article.category));
    return ["ALL", ...Array.from(cats)];
  }, [articles]);

  const { data: blogsData, isLoading, error } = useQuery({
    queryKey: ['blogs'],
    queryFn: () => fetch('http://localhost:3001/blogs').then(res => res.json()),
  });

  useEffect(() => {
    if (blogsData) {
      // Sort blogs by date descending (latest first)
      const sortedBlogs = blogsData.sort((a: Blog, b: Blog) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setBlogs(sortedBlogs);
      const transformedArticles: Article[] = sortedBlogs.map((blog: Blog) => ({
        id: blog.id,
        category: blog.category[0] || "GENERAL",
        categoryIcon: getCategoryIcon(blog.category[0] || "GENERAL"),
        title: blog.title,
        description: blog.description,
        timeAgo: calculateTimeAgo(blog.date),
        fullCategory: blog.category.join(", "),
        readTime: "5 Mins", // Default, could be calculated
        date: new Date(blog.date).toLocaleDateString(),
        content: <p className="text-card-foreground leading-relaxed">{blog.content}</p>,
        author: "CA Monk", // Default
        authorRole: "Content Creator",
        image: blog.coverImage,
      }));
      setArticles(transformedArticles);
      if (transformedArticles.length > 0) {
        setSelectedArticle(transformedArticles[0]);
      }
    }
  }, [blogsData]);

  useEffect(() => {
    if (selectedArticle && !filteredArticles.find(a => a.id === selectedArticle.id)) {
      setSelectedArticle(filteredArticles[0] || null);
    }
  }, [filteredArticles, selectedArticle]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <div className="bg-card py-12">
          <div className="mx-auto max-w-7xl px-6 text-center">
            <h1 className="mb-4 text-4xl font-bold text-card-foreground">CA MONK Blog</h1>
            <p className="text-muted-foreground">
              Stay updated with the latest trends in finance, accounting, and career growth
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Sidebar - Latest Articles */}
            <div className="lg:col-span-1">
              <h2 className="mb-4 text-xl font-bold text-card-foreground">Latest Articles</h2>
              <div className="mb-4 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1 text-sm rounded-full ${
                      selectedCategory === category
                        ? "bg-indigo-600 text-white"
                        : "bg-muted text-muted-foreground hover:bg-muted-foreground hover:text-muted"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <div className="space-y-4">
                {filteredArticles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    category={article.category}
                    categoryIcon={article.categoryIcon}
                    title={article.title}
                    description={article.description}
                    timeAgo={article.timeAgo}
                    onClick={() => setSelectedArticle(article)}
                  />
                ))}
              </div>
            </div>

            {/* Right Main Content - Featured Article */}
            {selectedArticle && (
              <div className="lg:col-span-2">
                <div className="rounded-lg bg-card shadow-sm overflow-hidden">
                  {/* Featured Image */}
                  <img
                    src={selectedArticle.image}
                    alt={`${selectedArticle.title} illustration`}
                    className="w-full h-64 object-cover"
                  />

                  {/* Article Header */}
                  <div className="p-8">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="text-sm font-medium text-indigo-600 uppercase">{selectedArticle.category}</span>
                      <span className="text-sm text-muted-foreground">{selectedArticle.readTime} read</span>
                    </div>

                    <h1 className="mb-4 text-3xl font-bold text-card-foreground">
                      {selectedArticle.title}
                    </h1>

                    <p className="mb-6 text-lg text-muted-foreground">
                      {selectedArticle.description}
                    </p>
      
                    <Button className="mb-6 bg-indigo-600 hover:bg-indigo-700">
                      <Share2 className="mr-2 h-4 w-4" />
                      Share Article
                    </Button>

                    {/* Article Metadata */}
                    <div className="mb-6 flex gap-8 border-b border-t border-border py-4">
                      <div>
                        <div className="text-xs text-muted-foreground uppercase mb-1">Category</div>
                        <div className="text-sm font-medium text-card-foreground">{selectedArticle.fullCategory}</div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground uppercase mb-1">Read Time</div>
                        <div className="text-sm font-medium text-card-foreground">{selectedArticle.readTime}</div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground uppercase mb-1">Date</div>
                        <div className="text-sm font-medium text-card-foreground">{selectedArticle.date}</div>
                      </div>
                    </div>

                    {/* Article Content */}
                    <div className="prose max-w-none">
                      {selectedArticle.content}
                    </div>

                    {/* Author Section */}
                    <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600"></div>
                        <div>
                          <div className="font-semibold text-card-foreground">Written by {selectedArticle.author}</div>
                          <div className="text-sm text-muted-foreground">{selectedArticle.authorRole}</div>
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
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <>
      <Header isDark={isDark} toggleTheme={toggleTheme} />
      <Routes>
        <Route path="/" element={<HomePage key={location.key} />} />
        <Route path="/create-blog" element={<CreateBlog />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
      </Routes>
    </>
  );
}