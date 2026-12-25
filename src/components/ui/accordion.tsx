import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

// Native disclosure widgets: answers are part of the server-rendered HTML (visible to crawlers that do
// not run JavaScript, and matching the FAQPage structured data), and open and close without scripts.
export function Accordion({ items, className }: { items: { q: string; a: React.ReactNode }[]; className?: string }) {
  return (
    <div className={cn("border-t border-stone-deep", className)}>
      {items.map((item, i) => (
        <details key={i} className="group border-b border-stone-deep">
          <summary className="flex w-full cursor-pointer list-none items-start justify-between gap-6 py-6 text-left text-midnight [&::-webkit-details-marker]:hidden">
            <h3 className="font-serif text-[1.375rem] leading-snug md:text-2xl">{item.q}</h3>
            <Plus
              aria-hidden
              className="mt-1.5 size-5 shrink-0 text-gold-deep transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <div className="max-w-3xl pb-7 text-[1.0625rem] leading-relaxed text-ink-muted">{item.a}</div>
        </details>
      ))}
    </div>
  );
}
