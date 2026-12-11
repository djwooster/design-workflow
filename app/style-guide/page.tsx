import type { Metadata } from "next";
import { GrowthComparison } from "@/components/charts/growth-comparison";
import { ChartLegend, ChartTooltipCard } from "@/components/charts/chart-parts";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { ChartDemo, EmptyTableDemo, MotionDemo, SparklineDemo, TableDemo } from "@/components/style-guide/demos";
import { GuideLabel, GuideSection, TokenName } from "@/components/style-guide/section";
import { Swatch } from "@/components/style-guide/swatch";
import { Badge, BandBadge, GrowthBadge, MasteryBadge } from "@/components/ui/badge";
import { Button, TextLink } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { SettingsIcon } from "@/components/ui/icons";
import { Field, Input, Select } from "@/components/ui/input";
import { Meter } from "@/components/ui/meter";
import { Metric } from "@/components/ui/metric";
import { SummaryPanel } from "@/components/ui/summary-panel";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { contrastRatio } from "@/lib/design/contrast";
import { motionSpec } from "@/lib/design/motion";
import { getDesignTokens, type Token } from "@/lib/design/tokens";
import { typeRoles } from "@/lib/design/typography";
import { BAND_LABEL, BAND_ORDER, MASTERY_ORDER } from "@/lib/domain";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Style guide" };

const SECTIONS = [
  ["color", "Color"],
  ["typography", "Typography"],
  ["spacing", "Spacing and layout"],
  ["radii", "Radii and shadow"],
  ["buttons", "Buttons"],
  ["inputs", "Inputs"],
  ["badges", "Badges"],
  ["bands", "Proficiency bands"],
  ["cards", "Cards and summaries"],
  ["table", "Table"],
  ["charts", "Charts"],
  ["motion", "Motion"],
] as const;

/** Tailwind's 4px scale, as literal classes so they are generated. */
const SPACING_STEPS = [
  { step: 1, className: "w-1" },
  { step: 2, className: "w-2" },
  { step: 3, className: "w-3" },
  { step: 4, className: "w-4" },
  { step: 6, className: "w-6" },
  { step: 8, className: "w-8" },
  { step: 12, className: "w-12" },
  { step: 16, className: "w-16" },
];

const RADIUS_CLASS: Record<string, string> = {
  "--radius-sm": "rounded-sm",
  "--radius-md": "rounded-md",
  "--radius-lg": "rounded-lg",
};

const RADIUS_USE: Record<string, string> = {
  "--radius-sm": "Bars, focus outlines on inline text",
  "--radius-md": "Controls: buttons, inputs, chips",
  "--radius-lg": "Cards, panels, menus",
};

const BAND_EXAMPLE_SCORE: Record<string, number> = { below: 22.0, approaching: 48.5, meets: 71.0, exceeds: 93.5 };

export default async function StyleGuidePage() {
  const tokens = await getDesignTokens();
  const group = (name: string) => tokens.groups.find((g) => g.name === name)?.tokens ?? [];
  const value = (name: string) => tokens.groups.flatMap((g) => g.tokens).find((t) => t.name === name)?.value ?? "";
  const colorGroups = ["Surface", "Text", "Accent", "Proficiency bands", "Data"];

  const ratio = (fg: string, bg: string) => {
    const r = contrastRatio(value(fg), value(bg));
    return r ? `${r.toFixed(2)}:1` : "—";
  };

  return (
    <PageContainer>
      <PageHeader
        title="Style guide"
        subtitle={
          <>
            Every token and component, rendered from <TokenName>{tokens.source}</TokenName>. Components use only these tokens.
          </>
        }
      />

      <nav aria-label="Style guide sections" className="flex flex-wrap gap-2">
        {SECTIONS.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className="focus-ring inline-flex h-7 items-center rounded-md border border-border bg-surface px-2.5 text-body-sm text-text-secondary transition-colors duration-150 ease-out hover:border-border-strong hover:text-text-primary"
          >
            {label}
          </a>
        ))}
      </nav>

      <GuideSection
        id="color"
        title="Color"
        description="Semantic tokens only. Warm neutrals carry the interface; the muted indigo accent marks interaction, selection, and written summaries. Hierarchy comes from type, weight, and opacity, not color."
      >
        {colorGroups.map((name) => (
          <div key={name} className="flex flex-col gap-2">
            <h3 className="text-heading text-text-primary">{name}</h3>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
              {group(name).map((t: Token) => (
                <Swatch key={t.name} token={t} />
              ))}
            </div>
          </div>
        ))}

        <Card>
          <CardHeader title="Text contrast" description="All text meets WCAG AA (4.5:1) on the surfaces it is used on." className="pb-2" />
          <Table caption="Contrast ratios">
            <THead>
              <tr>
                <TH>Text</TH>
                <TH>Background</TH>
                <TH>Sample</TH>
                <TH numeric>Ratio</TH>
              </tr>
            </THead>
            <TBody>
              {[
                { fg: "--color-text-primary", bg: "--color-bg", sample: "text-text-primary bg-bg" },
                { fg: "--color-text-secondary", bg: "--color-surface", sample: "text-text-secondary bg-surface" },
                { fg: "--color-text-muted", bg: "--color-surface-subtle", sample: "text-text-muted bg-surface-subtle" },
                { fg: "--color-text-muted", bg: "--color-accent-subtle", sample: "text-text-muted bg-accent-subtle" },
                { fg: "--color-accent", bg: "--color-accent-subtle", sample: "text-accent bg-accent-subtle" },
                { fg: "--color-accent-fg", bg: "--color-accent", sample: "text-accent-fg bg-accent" },
                ...BAND_ORDER.map((b) => ({
                  fg: `--color-band-${b}-fg`,
                  bg: `--color-band-${b}`,
                  sample: {
                    below: "text-band-below-fg bg-band-below",
                    approaching: "text-band-approaching-fg bg-band-approaching",
                    meets: "text-band-meets-fg bg-band-meets",
                    exceeds: "text-band-exceeds-fg bg-band-exceeds",
                  }[b],
                })),
              ].map((row) => (
                <TR key={`${row.fg}-${row.bg}`}>
                  <TD>
                    <TokenName>{row.fg}</TokenName>
                  </TD>
                  <TD>
                    <TokenName>{row.bg}</TokenName>
                  </TD>
                  <TD>
                    <span className={cn("inline-flex h-6 items-center rounded-sm px-2 text-body", row.sample)}>Winter benchmark</span>
                  </TD>
                  <TD numeric>{ratio(row.fg, row.bg)}</TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </Card>
      </GuideSection>

      <GuideSection
        id="typography"
        title="Typography"
        description="Geist Sans for interface text; Geist Mono with tabular figures for scores, metrics, and table numbers. Use only these roles."
      >
        <Card>
          <Table caption="Type scale">
            <THead>
              <tr>
                <TH>Role</TH>
                <TH>Sample</TH>
                <TH>Size / line height</TH>
                <TH>Weight</TH>
                <TH>Tracking</TH>
                <TH>Use</TH>
              </tr>
            </THead>
            <TBody>
              {typeRoles.map((r) => {
                const spec = tokens.typeSpecs.find((s) => s.role === r.role);
                return (
                  <TR key={r.role}>
                    <TD>
                      <TokenName>--text-{r.role}</TokenName>
                    </TD>
                    <TD className="py-3">
                      <span className={cn(r.className, "text-text-primary")}>{r.mono ? "211.7" : r.role === "label" ? "Needs attention" : "Fractions scores"}</span>
                    </TD>
                    <TD className="tabular">{spec ? `${spec.size} / ${spec.lineHeight}` : "Missing token"}</TD>
                    <TD className="tabular">{spec?.weight ?? "—"}</TD>
                    <TD className="tabular">{spec?.letterSpacing ?? "0"}</TD>
                    <TD>
                      {r.use}
                      {r.mono ? " (mono)" : ""}
                    </TD>
                  </TR>
                );
              })}
            </TBody>
          </Table>
        </Card>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {group("Typography")
            .filter((t) => t.name.startsWith("--font-"))
            .map((t) => (
              <Card key={t.name} className="flex flex-col gap-2 p-4">
                <TokenName>{t.name}</TokenName>
                <p className={cn("text-title text-text-primary", t.name === "--font-mono" && "tabular")}>
                  {t.name === "--font-mono" ? "0123456789 +12 −3 62.5%" : "How is my class doing?"}
                </p>
                <p className="tabular text-body-sm text-text-muted">{t.value}</p>
              </Card>
            ))}
        </div>
      </GuideSection>

      <GuideSection
        id="spacing"
        title="Spacing and layout"
        description="Tailwind's 4px scale only. Tight inside components (gap-2, p-3, p-4); generous between sections (gap-8 and up)."
      >
        <Card>
          <CardBody className="flex flex-col gap-2">
            {SPACING_STEPS.map((s) => (
              <div key={s.step} className="grid grid-cols-6 items-center gap-3">
                <span className="tabular text-body-sm text-text-primary">{s.step}</span>
                <span className="tabular text-body-sm text-text-muted">{s.step * 4}px</span>
                <div className="col-span-4">
                  <div className={cn("h-3 rounded-sm bg-accent", s.className)} />
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {group("Layout").map((t) => (
            <Card key={t.name} className="flex flex-col gap-1 p-4">
              <TokenName>{t.name}</TokenName>
              <span className="tabular text-body-sm text-text-muted">{t.value}</span>
              <span className="text-body-sm text-text-secondary">
                {t.name === "--spacing-sidebar" ? "Fixed sidebar width (w-sidebar, pl-sidebar)" : "Content max width (max-w-content)"}
              </span>
            </Card>
          ))}
        </div>
      </GuideSection>

      <GuideSection id="radii" title="Radii and shadow" description="rounded-md for controls, rounded-lg for cards. No shadows except menus, popovers, and chart tooltips.">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {group("Radii").map((t) => (
            <Card key={t.name} className="flex flex-col gap-3 p-4">
              <div className={cn("h-12 border border-border-strong bg-surface-subtle", RADIUS_CLASS[t.name])} />
              <div className="flex flex-col gap-0.5">
                <TokenName>{t.name}</TokenName>
                <span className="tabular text-body-sm text-text-muted">{t.value}</span>
                <span className="text-body-sm text-text-secondary">{RADIUS_USE[t.name]}</span>
              </div>
            </Card>
          ))}
          <Card className="flex flex-col gap-3 p-4">
            <div className="h-12 rounded-full border border-border-strong bg-surface-subtle" />
            <div className="flex flex-col gap-0.5">
              <TokenName>rounded-full</TokenName>
              <span className="text-body-sm text-text-secondary">Badges and meters</span>
            </div>
          </Card>
        </div>
        {group("Shadow").map((t) => (
          <div key={t.name} className="flex flex-col gap-3 rounded-lg bg-surface-subtle p-6 md:flex-row md:items-center md:gap-8">
            <div className="h-16 w-48 rounded-lg border border-border bg-surface shadow-popover" />
            <div className="flex flex-col gap-0.5">
              <TokenName>{t.name}</TokenName>
              <span className="tabular text-body-sm text-text-muted">{t.value}</span>
            </div>
          </div>
        ))}
      </GuideSection>

      <GuideSection id="buttons" title="Buttons" description="Small and tight, one size. Primary uses the accent; secondary is bordered neutral; ghost is for icon buttons. All get a visible focus ring.">
        <Card>
          <CardBody className="flex flex-wrap items-center gap-6">
            <div className="flex flex-col gap-2">
              <GuideLabel>Primary</GuideLabel>
              <Button variant="primary">Export report</Button>
            </div>
            <div className="flex flex-col gap-2">
              <GuideLabel>Secondary</GuideLabel>
              <Button>View all students</Button>
            </div>
            <div className="flex flex-col gap-2">
              <GuideLabel>Ghost icon</GuideLabel>
              <Button variant="ghost" icon aria-label="Settings">
                <SettingsIcon />
              </Button>
            </div>
            <div className="flex flex-col gap-2">
              <GuideLabel>Disabled</GuideLabel>
              <Button variant="primary" disabled>
                Export report
              </Button>
            </div>
            <div className="flex flex-col gap-2">
              <GuideLabel>Text link</GuideLabel>
              <TextLink href="/standards">View item results</TextLink>
            </div>
          </CardBody>
        </Card>
      </GuideSection>

      <GuideSection id="inputs" title="Inputs" description="1px border that strengthens on hover and turns accent on focus, with a visible accent focus ring.">
        <Card>
          <CardBody className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Field label="Search students" htmlFor="sg-search">
              <Input id="sg-search" placeholder="Name" />
            </Field>
            <Field label="Assessment window" htmlFor="sg-window" hint="Results default to the latest window.">
              <Select id="sg-window" defaultValue="winter">
                <option value="winter">Winter 2026</option>
                <option value="fall">Fall 2026</option>
                <option value="spring">Spring 2026</option>
              </Select>
            </Field>
            <Field label="Class" htmlFor="sg-disabled">
              <Input id="sg-disabled" value="Room 12 · Math 5" disabled readOnly />
            </Field>
          </CardBody>
        </Card>
      </GuideSection>

      <GuideSection id="badges" title="Badges" description="Small and rounded-full, for bands and statuses. Always a text label; color is never the only signal.">
        <Card>
          <CardBody className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>Below projected growth</Badge>
              <Badge tone="accent">Ready for challenge</Badge>
              <GrowthBadge status="above" />
              <GrowthBadge status="met" />
              <GrowthBadge status="below" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {MASTERY_ORDER.map((l) => (
                <MasteryBadge key={l} level={l} />
              ))}
              <span className="text-body-sm text-text-muted">Mastery reuses the band palette: Mastered → Meets, Developing → Approaching, Not yet → Below.</span>
            </div>
          </CardBody>
        </Card>
      </GuideSection>

      <GuideSection id="bands" title="Proficiency bands" description="Each band has a soft background, a readable foreground, and a mid-tone mark for bars. Always shown with its label.">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {BAND_ORDER.map((b) => (
            <Card key={b} className="flex flex-col gap-3 p-4">
              <BandBadge band={b} />
              <Meter value={BAND_EXAMPLE_SCORE[b]} tone={b} label={`${BAND_LABEL[b]} mark color`} />
              <ul className="flex flex-col gap-0.5">
                {[`--color-band-${b}`, `--color-band-${b}-fg`, `--color-band-${b}-mark`].map((name) => (
                  <li key={name} className="flex items-center justify-between gap-2">
                    <TokenName>{name.replace("--color-", "")}</TokenName>
                    <span className="tabular text-body-sm text-text-muted">{value(name)}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </GuideSection>

      <GuideSection id="cards" title="Cards and summaries" description="Cards are surface with a 1px border and rounded-lg, no shadow. Written summaries sit on the accent tint, always show their source, and keep the evidence one click away.">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card>
            <CardHeader title="Card heading" description="Supporting text in body-sm, muted." />
            <CardBody>
              <p className="text-body text-text-secondary">Body text sits in a 16px padded area. Headings use the heading role.</p>
            </CardBody>
          </Card>
          <Card className="p-4">
            <Metric label="At or above Meets" value={62.5} format="percent" context="15 of 24 students · Fall 37.5%" />
          </Card>
          <EmptyState title="No students flagged" description="Every empty or missing state gets a written message like this one." />
        </div>
        <SummaryPanel
          eyebrow="Summary"
          summary={{
            text: "Written summaries describe what the results show in plain, specific language, with the numbers behind them one click away.",
            freshness: { windowId: "winter-2026", label: "Winter benchmark", date: "2026-12-04" },
            evidence: [
              { label: "Source", value: "Winter benchmark item results" },
              { label: "Rule", value: "No labels for students; describe results instead" },
            ],
          }}
        />
      </GuideSection>

      <GuideSection id="table" title="Table" description="No outer border, faint row dividers, label-style headers, row hover, sortable columns, and numbers right-aligned in mono.">
        <TableDemo />
        <EmptyTableDemo />
      </GuideSection>

      <GuideSection id="charts" title="Charts" description="Faint horizontal gridlines only, a custom legend, a tooltip on surface with a border, and colors from the data tokens.">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader title="Line chart" description="Hover a point for the tooltip." />
            <CardBody>
              <ChartDemo />
            </CardBody>
          </Card>
          <div className="flex flex-col gap-4">
            <Card className="flex flex-col gap-3 p-4">
              <p className="text-heading text-text-primary">Tooltip</p>
              <ChartTooltipCard
                title="Winter"
                rows={[
                  { label: "Score · Meets", value: "220", colorClass: "bg-data-1" },
                  { label: "Projected", value: "209", colorClass: "bg-data-2" },
                ]}
              />
            </Card>
            <Card className="flex flex-col gap-3 p-4">
              <p className="text-heading text-text-primary">Legend and sparkline</p>
              <ChartLegend
                items={[
                  { label: "Series 1", colorClass: "bg-data-1" },
                  { label: "Series 2", colorClass: "bg-data-2" },
                  { label: "Series 3", colorClass: "bg-data-3" },
                  { label: "Series 4", colorClass: "bg-data-4" },
                ]}
              />
              <SparklineDemo />
            </Card>
            <Card className="flex flex-col gap-3 p-4">
              <p className="text-heading text-text-primary">Bars</p>
              <GrowthComparison growth={{ fromWindowId: "fall-2026", toWindowId: "winter-2026", actual: 27, projected: 16, percentOfProjected: 168.75, status: "above" }} />
            </Card>
          </div>
        </div>
      </GuideSection>

      <GuideSection
        id="motion"
        title="Motion"
        description="Entrances fade and slide up 8px over 0.3s; lists stagger by 0.04s; numbers animate with animate(). Ease-out only, no springs, nothing longer than 0.4s. Reduced-motion settings are respected."
      >
        <Card>
          <Table caption="Motion tokens">
            <THead>
              <tr>
                <TH>Token</TH>
                <TH>Value</TH>
                <TH>Use</TH>
              </tr>
            </THead>
            <TBody>
              {motionSpec.map((m) => (
                <TR key={m.name}>
                  <TD>
                    <TokenName>{m.name}</TokenName>
                  </TD>
                  <TD className="tabular">{m.value}</TD>
                  <TD>{m.use}</TD>
                </TR>
              ))}
              {group("Motion").map((t) => (
                <TR key={t.name}>
                  <TD>
                    <TokenName>{t.name}</TokenName>
                  </TD>
                  <TD className="tabular">{t.value}</TD>
                  <TD>CSS transitions (ease-out utility): hover, focus, menus</TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </Card>
        <MotionDemo />
      </GuideSection>
    </PageContainer>
  );
}
