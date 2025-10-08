import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface AlertCardProps {
  variant: "success" | "error" | "warning" | "info";
  title?: string;
  children: ReactNode;
  className?: string;
}

const variantStyles = {
  success: {
    container: "bg-success/10 border-success/50 text-success-foreground",
    icon: "ri-check-circle-line text-success",
    titleColor: "text-success-foreground",
  },
  error: {
    container: "bg-error/10 border-error/50 text-error-foreground",
    icon: "ri-error-warning-line text-error",
    titleColor: "text-error-foreground",
  },
  warning: {
    container: "bg-warning/10 border-warning/50 text-warning-foreground",
    icon: "ri-alert-line text-warning",
    titleColor: "text-warning-foreground",
  },
  info: {
    container: "bg-info/10 border-info/50 text-info-foreground",
    icon: "ri-information-line text-info",
    titleColor: "text-info-foreground",
  },
};

export function AlertCard({ variant, title, children, className }: AlertCardProps) {
  const styles = variantStyles[variant];

  return (
    <div
      className={cn(
        "border rounded-lg p-4",
        styles.container,
        className
      )}
    >
      <div className="flex items-start">
        <i className={cn(styles.icon, "text-lg mr-3")}></i>
        <div className="flex-1">
          {title && (
            <h3 className={cn("text-sm font-medium mb-1", styles.titleColor)}>
              {title}
            </h3>
          )}
          <p className="text-sm">{children}</p>
        </div>
      </div>
    </div>
  );
}
