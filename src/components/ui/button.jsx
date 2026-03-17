/**
 * shadcn/ui - Button (JavaScript version)
 *
 * Students can add more shadcn components later using:
 *   npx shadcn@latest add <component>
 */
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils.js";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] " +
    "disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] hover:opacity-90",
        outline: "border bg-transparent hover:bg-[hsl(var(--secondary))]",
        ghost: "hover:bg-[hsl(var(--secondary))]"
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

/**
 * @param {{
 *  asChild?: boolean,
 *  className?: string,
 *  variant?: "default" | "outline" | "ghost",
 *  size?: "default" | "sm" | "lg",
 *  [key: string]: unknown
 * }} props
 */
export function Button({ asChild = false, className, variant, size, ...props }) {
  const Comp = asChild ? Slot : "button";

  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}
