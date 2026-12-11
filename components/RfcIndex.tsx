"use client";

import Link from "next/link";
import { Fragment, useState } from "react";

import { areaLabel, formatDate, rfcPulls, rfcSource, type Rfc } from "@/lib/content";
import { inline } from "@/lib/inline";

/** The line above a proposal: its area, the day it merged, and its
 *  status. `Implemented` means the feature ships. */
export function RfcMeta({ rfc, className = "" }: { rfc: Rfc; className?: string }) {
  return (
    <p className={`m-0 text-[13px] text-muted ${className}`} data-status={rfc.status}>
      {areaLabel(rfc.area)} · Merged <time dateTime={rfc.merged}>{formatDate(rfc.merged)}</time> ·{" "}
      <span className={rfc.status === "Implemented" ? "text-accent-ink" : undefined}>{rfc.status}</span>
    </p>
  );
}

/** The merged RFCs as cards, with a row of area filters above them. The
 *  filter runs here, in the browser: the page itself is static. */
export default function RfcIndex({ rfcs, areas }: { rfcs: Rfc[]; areas: string[] }) {
  const [area, setArea] = useState<string>("all");
  const shown = area === "all" ? rfcs : rfcs.filter((r) => r.area === area);

  if (rfcs.length === 0) {
    return (
      <div className="glass max-w-[620px] rounded-[14px] p-6">
        <h2 className="m-0 mb-2 text-[20px] font-bold">No proposal has merged yet</h2>
        <p className="m-0 text-[15px] text-ink-2">
          The first RFCs are open pull requests. Read them on GitHub and comment there while the design is open.
        </p>
        <a
          href={rfcPulls}
          className="btn-primary mt-5 inline-flex min-h-10 items-center rounded-lg px-4 text-[14.5px] font-semibold no-underline"
        >
          The open proposals on GitHub
        </a>
      </div>
    );
  }

  return (
    <>
      <fieldset className="rfc-filters">
        <legend className="sr-only">Filter by area</legend>
        <button type="button" aria-pressed={area === "all"} onClick={() => setArea("all")}>
          All <small>{rfcs.length}</small>
        </button>
        {areas.map((a) => (
          <button key={a} type="button" aria-pressed={area === a} onClick={() => setArea(a)}>
            {areaLabel(a)} <small>{rfcs.filter((r) => r.area === a).length}</small>
          </button>
        ))}
      </fieldset>
      <div className="mt-6 grid gap-4 md:grid-cols-2" data-rfc-list data-count={shown.length}>
        {shown.map((r) => (
          <article key={r.slug} className="glass relative flex h-full flex-col rounded-[14px] p-5" data-rfc={r.slug} data-area={r.area}>
            <RfcMeta rfc={r} className="mb-2" />
            <h2 className="m-0 mb-2 text-[19px] font-bold leading-[1.25] tracking-tight">
              {inline(r.title).map((n, j) => (
                <Fragment key={j}>{n}</Fragment>
              ))}
            </h2>
            <p className="m-0 text-[14.5px] text-ink-2 [&_code]:text-[0.9em] [&_code]:text-ink">
              {inline(r.summary).map((n, j) => (
                <Fragment key={j}>{n}</Fragment>
              ))}
            </p>
            <div className="mt-auto flex items-center gap-4 pt-4 text-[13.5px]">
              <Link href={`/rfcs/${r.slug}/`} className="card-link">
                Read the RFC
              </Link>
              <a href={rfcSource(r.slug)} className="card-aside text-muted">
                The file on GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
