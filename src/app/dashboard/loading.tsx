import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main aria-busy="true" className="mx-auto grid max-w-4xl gap-8 p-8">
      <div className="flex items-center gap-8"><Skeleton className="size-10" /><Skeleton className="h-7 w-24" /><Skeleton className="h-7 w-24" /></div>
      {[0, 1].map((s) => (
        <div key={s} className="grid gap-3"><Skeleton className="h-5 w-40" /><Skeleton className="h-14" /><Skeleton className="h-14" /></div>
      ))}
    </main>
  );
}
