import * as React from "react";

import { cn } from "@/lib/utils";

const buttonVariants = {
  default: "bg-background text-text-color hover:bg-background/90",
  destructive: "bg-red-500 text-text-color hover:bg-red-500/90",
  outline: "border border-border-color bg-background hover:bg-text-color hover:text-background",
  secondary: "bg-text-color text-background hover:bg-text-color/80",
  ghost: "hover:bg-badge-color hover:text-link-color",
  link: "bg-badge-color text-link-color underline-offset-4 hover:underline",
  primary: "bg-button-bg text-background hover:bg-button-hover",
};

const sizeVariants = {
  default: "h-10 px-4 py-2",
  sm: "h-9 rounded-md px-3",
  lg: "h-11 rounded-md px-8",
  icon: "h-10 w-10",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof sizeVariants;
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const Component = "button";
    return (
      <Component
        className={cn(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
          buttonVariants[variant],
          sizeVariants[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
