import { cn } from "@/lib/utils";
import type { PropsWithChildren } from "react";

interface PanelProps extends PropsWithChildren {
  className?: string;
}

export function Panel({ className, children }: PanelProps) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-white/60 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,74,58,0.12)] backdrop-blur",
        className
      )}
    >
      {children}
    </div>
  );
}
