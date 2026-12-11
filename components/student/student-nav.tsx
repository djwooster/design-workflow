import { ButtonLink } from "@/components/ui/button";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";
import type { StudentNeighbors } from "@/lib/types";
import { buttonClass } from "@/components/ui/button";

/** Previous / next in roster order, so a teacher can step through the class. */
export function StudentNav({ neighbors }: { neighbors: StudentNeighbors }) {
  return (
    <nav aria-label="Step through students" className="flex items-center gap-1">
      {neighbors.previous ? (
        <ButtonLink href={`/students/${neighbors.previous.id}`} icon aria-label={`Previous student: ${neighbors.previous.displayName}`} title={neighbors.previous.displayName}>
          <ChevronLeftIcon />
        </ButtonLink>
      ) : (
        <span aria-hidden="true" className={buttonClass("secondary", true, "pointer-events-none opacity-40")}>
          <ChevronLeftIcon />
        </span>
      )}
      <span className="px-2 text-body-sm text-text-muted">
        <span className="tabular">{neighbors.position}</span> of <span className="tabular">{neighbors.total}</span>
      </span>
      {neighbors.next ? (
        <ButtonLink href={`/students/${neighbors.next.id}`} icon aria-label={`Next student: ${neighbors.next.displayName}`} title={neighbors.next.displayName}>
          <ChevronRightIcon />
        </ButtonLink>
      ) : (
        <span aria-hidden="true" className={buttonClass("secondary", true, "pointer-events-none opacity-40")}>
          <ChevronRightIcon />
        </span>
      )}
    </nav>
  );
}
