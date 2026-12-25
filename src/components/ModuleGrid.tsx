import { orgavia } from "@/lib/content";

/**
 * OrgaviaHR modules as one dot-built grid, each tile marked with its real development status.
 * Wording agreed with Paul on 25 Dec 2026. The three statuses must stay distinct (brief: no overstating the product):
 *  - Available: the functionality exists in the current build. It does NOT mean commercially available.
 *  - Expanding: the module is actively being built, not merely receiving enhancements.
 *  - Roadmap: a future development intention, not a promised delivery date.
 * Tiles are plain list items, not links or buttons.
 */
export const statuses = [
  { key: "available", label: "Available capabilities", note: "Available in the current build", items: orgavia.available },
  { key: "expanding", label: "Expanding capabilities", note: "Currently being built", items: orgavia.developing },
  { key: "roadmap", label: "On the roadmap", note: "Identified for future development", items: orgavia.planned },
] as const;

export function DevStatusNote() {
  return (
    <div className="dev-note" role="note">
      <p className="dev-note-title">Product development status</p>
      <p>OrgaviaHR is currently in development and has not yet been commercially launched. Capabilities are at different stages of development and availability.</p>
    </div>
  );
}

export function StatusLegend() {
  return (
    <ul className="mg-legend" aria-label="What the status dots mean">
      {statuses.map((s) => (
        <li key={s.key} className={"st-" + s.key}>
          <i className="mg-dot" aria-hidden="true" />
          <span><b>{s.label}</b> <span className="mg-count">{s.items.length}</span><br /><small>{s.note}</small></span>
        </li>
      ))}
    </ul>
  );
}

export function ModuleGrid({ notes, detailed = false, dark = false }: { notes?: Record<string, string>; detailed?: boolean; dark?: boolean }) {
  let n = 0;
  return (
    <div className={"modgrid" + (detailed ? " detailed" : "") + (dark ? " on-dark" : "")}>
      <div className="mg-side">
        <StatusLegend />
        <DevStatusNote />
      </div>
      <ul className="mg-tiles" data-reveal aria-label="OrgaviaHR modules and their development status">
        {statuses.map((s) =>
          s.items.map((m) => (
            <li key={m} className={"mg-tile st-" + s.key} style={{ ["--i" as string]: n++ }}>
              <span className="mg-face dotmask">
                <span className="mg-name"><i className="mg-dot" aria-hidden="true" />{m}</span>
                <span className="sr">, {s.label.toLowerCase()} ({s.note.toLowerCase()})</span>
                {detailed && notes?.[m] && <span className="mg-text">{notes[m]}</span>}
                {detailed && <span className="mg-status" aria-hidden="true">{s.note}</span>}
              </span>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
