import { cn } from "@/lib/utils";
import type { ChartDatum } from "@/types/demo";

interface BarChartProps {
  data: ChartDatum[];
  valueSuffix?: string;
  className?: string;
}

export function BarChart({ data, valueSuffix = "", className }: BarChartProps) {
  const highest = Math.max(...data.map((item) => item.value));

  return (
    <div className={cn("space-y-4", className)}>
      {data.map((item) => {
        const width = Math.max((item.value / highest) * 100, 8);
        const isPrimary = item.accent === "primary";

        return (
          <div key={item.label} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[--color-ink]">{item.label}</span>
              <span className="text-[--color-muted]">
                {item.value.toLocaleString()}
                {valueSuffix}
              </span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-[--color-surface-strong]">
              <div
                className={cn(
                  "h-full rounded-full",
                  isPrimary
                    ? "bg-gradient-to-r from-[--color-primary] to-[--color-primary-deep]"
                    : "bg-[rgba(15,107,79,0.36)]"
                )}
                style={{ width: `${width}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
