interface GradientBadgeProps {
  children: React.ReactNode;
}

export function GradientBadge({
  children,
}: GradientBadgeProps) {
  return (
    <div className="inline-flex items-center rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1 text-sm font-medium text-violet-300 backdrop-blur-xl">
      {children}
    </div>
  );
}