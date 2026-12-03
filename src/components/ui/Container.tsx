import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ContainerWidth = "default" | "narrow" | "wide";

interface ContainerProps {
  children: ReactNode;
  size?: ContainerWidth;
  className?: string;
}

const widthClasses: Record<ContainerWidth, string> = {
  narrow: "max-w-[920px]",
  default: "max-w-[1320px]",
  wide: "max-w-[1440px]",
};

export function Container({
  children,
  size = "default",
  className,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 xs:px-5 sm:px-6 lg:px-8",
        widthClasses[size],
        className
      )}
    >
      {children}
    </div>
  );
}
