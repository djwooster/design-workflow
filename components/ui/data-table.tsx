"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SortIcon } from "./icons";
import { Table, TBody, TD, TH, THead, TR } from "./table";
import { EmptyState } from "./empty-state";

export interface Column<T> {
  key: string;
  header: string;
  numeric?: boolean;
  /** Return a value to make the column sortable. */
  sortValue?: (row: T) => string | number;
  render: (row: T) => ReactNode;
  className?: string;
}

type SortState = { key: string; direction: "asc" | "desc" } | null;

/**
 * Sortable table built on the table primitives. Rendering lives in the caller's
 * client component, so column definitions stay next to the screen that uses them.
 */
export function DataTable<T>({
  rows,
  columns,
  rowKey,
  caption,
  initialSort = null,
  rowHref,
  empty,
}: {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  caption: string;
  initialSort?: SortState;
  /** Makes each row navigate; the first cell becomes a real link for keyboard and screen readers. */
  rowHref?: (row: T) => string;
  empty?: { title: string; description?: string };
}) {
  const [sort, setSort] = useState<SortState>(initialSort);
  const router = useRouter();

  const sorted = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    if (!col?.sortValue) return rows;
    const factor = sort.direction === "asc" ? 1 : -1;
    return [...rows].sort((a, b) => {
      const av = col.sortValue!(a);
      const bv = col.sortValue!(b);
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * factor;
      return String(av).localeCompare(String(bv)) * factor;
    });
  }, [rows, columns, sort]);

  const toggle = (col: Column<T>) => {
    setSort((current) => {
      if (current?.key !== col.key) return { key: col.key, direction: col.numeric ? "desc" : "asc" };
      return { key: col.key, direction: current.direction === "asc" ? "desc" : "asc" };
    });
  };

  if (rows.length === 0) {
    return <EmptyState title={empty?.title ?? "Nothing to show yet"} description={empty?.description} className="m-4" />;
  }

  return (
    <Table caption={caption}>
      <THead>
        <tr>
          {columns.map((col) => {
            const active = sort?.key === col.key ? sort.direction : null;
            return (
              <TH
                key={col.key}
                numeric={col.numeric}
                className={col.className}
                aria-sort={active === "asc" ? "ascending" : active === "desc" ? "descending" : col.sortValue ? "none" : undefined}
              >
                {col.sortValue ? (
                  <button
                    type="button"
                    onClick={() => toggle(col)}
                    className={cn(
                      "focus-ring -mx-1 inline-flex cursor-pointer items-center gap-1 rounded-sm px-1 uppercase transition-colors duration-150 ease-out hover:text-text-primary",
                      active && "text-text-primary",
                      col.numeric && "flex-row-reverse",
                    )}
                  >
                    {col.header}
                    <SortIcon sort={active} className={cn("size-3", !active && "opacity-50")} />
                  </button>
                ) : (
                  col.header
                )}
              </TH>
            );
          })}
        </tr>
      </THead>
      <TBody>
        {sorted.map((row) => {
          const href = rowHref?.(row);
          return (
            <TR key={rowKey(row)} interactive={!!href} className={href ? "cursor-pointer" : undefined}>
              {columns.map((col, i) => (
                <TD
                  key={col.key}
                  numeric={col.numeric}
                  className={col.className}
                  onClick={href ? () => router.push(href) : undefined}
                >
                  {i === 0 && href ? (
                    <Link
                      href={href}
                      onClick={(e) => e.stopPropagation()}
                      className="focus-ring rounded-sm font-medium text-text-primary"
                    >
                      {col.render(row)}
                    </Link>
                  ) : (
                    col.render(row)
                  )}
                </TD>
              ))}
            </TR>
          );
        })}
      </TBody>
    </Table>
  );
}
