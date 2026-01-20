interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
}

export const Button = ({ className = "", children, ...props }: ButtonProps) => {
  const baseClass = "inline-flex items-center justify-center rounded-md text-sm font-medium px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700 transition-colors";

  return (
    <button
      className={`${baseClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};