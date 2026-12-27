import { cn } from "@/lib/utils";
/** Squelette de chargement avec reflet qui passe. */
export function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return <div aria-hidden className={cn("skeleton rounded-lg", className)} {...props} />;
}
