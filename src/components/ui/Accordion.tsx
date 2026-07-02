import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type QA = { question: string; answer: string };

function AccordionItem({ item }: { item: QA }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-slateborder">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
        aria-expanded={open}
      >
        <span className="text-lg font-bold text-navy">{item.question}</span>
        <Plus
          className={cn(
            "h-5 w-5 shrink-0 text-brand-blue transition-transform duration-300 ease-out",
            open && "rotate-45",
          )}
          strokeWidth={2}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-3xl pb-6 text-base leading-relaxed text-body">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Accordion — shadcn/ui-style accordion. Each item expands independently
 * with a smooth height/opacity transition.
 */
export function Accordion({ items }: { items: QA[] }) {
  return (
    <div className="border-t border-slateborder">
      {items.map((item) => (
        <AccordionItem key={item.question} item={item} />
      ))}
    </div>
  );
}
