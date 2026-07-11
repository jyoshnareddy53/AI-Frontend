import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface ProgressBarProps {
  progress: number;
  className?: string;
  barClassName?: string;
  showPercentage?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function ProgressBar({
  progress,
  className,
  barClassName,
  showPercentage = false,
  size = "md",
}: ProgressBarProps) {
  const sizes = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4",
  };

  return (
    <div className={cn("w-full", className)}>
      <div className={cn("w-full bg-secondary-200 dark:bg-secondary-700 rounded-full overflow-hidden", sizes[size])}>
        <motion.div
          className={cn("gradient-primary rounded-full", barClassName)}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(progress, 100)}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
      {showPercentage && (
        <span className="text-xs text-secondary-500 mt-1">{progress}%</span>
      )}
    </div>
  );
}
