import { Card } from "@frontend/components/ui";
import { cn } from "@frontend/utils/cn";

export interface AdminStatCardProps {
  label: string;
  value: string | number;
  helper?: string;
  accent?: boolean;
  className?: string;
}

export function AdminStatCard({
  label,
  value,
  helper,
  accent = false,
  className,
}: AdminStatCardProps) {
  return (
    <Card
      variant="default"
      padding="md"
      className={cn(
        "flex flex-col justify-between gap-2",
        accent && "border-border-accent/60 bg-surface-elevated/60",
        className
      )}
    >
      <p className="text-label-uppercase text-text-muted">{label}</p>
      <p
        className={cn(
          "font-display text-3xl font-semibold tracking-tight",
          accent ? "text-accent-hover" : "text-text-primary"
        )}
      >
        {value}
      </p>
      {helper ? <p className="text-xs text-text-secondary">{helper}</p> : null}
    </Card>
  );
}
