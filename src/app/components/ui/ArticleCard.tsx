import { Clock } from "lucide-react";

interface ArticleCardProps {
  category: string;
  categoryIcon?: string;
  title: string;
  description: string;
  timeAgo: string;
  onClick?: () => void;
}

export function ArticleCard({
  category,
  categoryIcon,
  title,
  description,
  timeAgo,
  onClick,
}: ArticleCardProps) {
  return (
    <div
      className="rounded-lg border border-gray-200 bg-white p-4 hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          {categoryIcon && <span>{categoryIcon}</span>}
          <span className="uppercase">{category}</span>
        </div>
        <span className="text-xs text-gray-400">{timeAgo}</span>
      </div>
      <h3 className="mb-2 font-semibold text-gray-900">{title}</h3>
      <p className="mb-3 text-sm text-gray-600 line-clamp-2">{description}</p>
    </div>
  );
}