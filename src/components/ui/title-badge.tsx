export interface TitleBadgeProps {
  title: string;
  opacity?: number;
}

export default function TitleBadge({ title, opacity }: TitleBadgeProps) {
  return (
    <div
      style={
        opacity !== undefined
          ? { backgroundColor: `rgba(0,0,0,${opacity})` }
          : undefined
      }
      className="w-fit border-l-4 border-theme-maroon bg-surface-stone px-3 py-1 font-display text-sm font-semibold text-ink"
    >
      {title}
    </div>
  );
}
