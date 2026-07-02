import { StaggerItem } from "@/lib/motion";

/**
 * ProcessStep — one step in the "How it works" sequence.
 * Large blue number, thin navy divider, navy title, grey description.
 * `expanded` switches the one-line description for a fuller paragraph.
 */
export function ProcessStep({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <StaggerItem className="flex flex-col">
      <span className="font-serif text-4xl font-normal leading-none text-brass sm:text-6xl">
        {number}
      </span>
      <div className="mt-5 border-t border-ink/15 pt-5">
        <h3 className="text-lg font-bold text-ink">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-body">{description}</p>
      </div>
    </StaggerItem>
  );
}
