import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ContainerProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly narrow?: boolean;
}

export function Container({ children, className, narrow = false }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-10",
        narrow ? "max-w-[960px]" : "max-w-[1280px]",
        className
      )}
    >
      {children}
    </div>
  );
}
