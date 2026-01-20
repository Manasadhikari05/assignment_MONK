import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "./button";

export function CreateBlog() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    category: "",
    title: "",
    date: "",
    description: "",
    coverImage: "",
    content: "",
    tags: "",
  });

  const createBlogMutation = useMutation({
    mutationFn: (newBlog: any) => fetch('http://localhost:3001/blogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newBlog),
    }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
      alert("Blog created successfully!");
      setFormData({
        category: "",
        title: "",
        date: "",
        description: "",
        coverImage: "",
        content: "",
        tags: "",
      });
      navigate('/');
    },
    onError: () => {
      alert("Error creating blog");
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createBlogMutation.mutate({
      id: Date.now().toString(), // Simple ID generation
      title: formData.title,
      category: [formData.category], // Single category as array
      description: formData.description,
      date: new Date(formData.date).toISOString(),
      coverImage: formData.coverImage || 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg', // Default image
      content: formData.content,
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="mx-auto max-w-4xl px-6 py-12 flex-1">
        <h1 className="text-3xl font-bold text-card-foreground mb-8">Create New Blog</h1>

        <form onSubmit={handleSubmit} className="bg-card rounded-lg shadow-sm p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-card-foreground focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              >
                <option value="">Select Category</option>
                <option value="FINANCE">Finance</option>
                <option value="CAREER">Career</option>
                <option value="REGULATIONS">Regulations</option>
                <option value="SKILLS">Skills</option>
                <option value="TECHNOLOGY">Technology</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">
                Blog Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-card-foreground focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">
                Date
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-card-foreground focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">
                Blog Cover Image URL
              </label>
              <input
                type="url"
                name="coverImage"
                value={formData.coverImage}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-card-foreground focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-card-foreground mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-card-foreground focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Short summary of the blog"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-card-foreground mb-2">
              Blog Content
            </label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows={10}
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-card-foreground focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Full content of the blog"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-card-foreground mb-2">
              Tags
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="Comma-separated keywords (e.g., finance, career, tips)"
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-card-foreground focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex gap-4">
            <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700">
              Create Blog
            </Button>
            <Button
              type="button"
              onClick={() => window.history.back()}
              className="bg-gray-600 hover:bg-gray-700"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}