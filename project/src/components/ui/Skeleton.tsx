import { cn } from "../../lib/utils";

interface SkeletonProps {
  className?: string;
}

export default function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse bg-secondary-200 dark:bg-secondary-700 rounded-lg",
        className
      )}
    />
  );
}
