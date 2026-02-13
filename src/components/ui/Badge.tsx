type BadgeProps = {
  children: React.ReactNode;
  variant?: "green" | "blue" | "grey";
  className?: string;
};

export default function Badge({ children, variant = "green", className = "" }: BadgeProps) {
  const variants = {
    green: "bg-accent/10 text-accent",
    blue: "bg-blue/10 text-blue",
    grey: "bg-light-grey text-text-secondary",
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
