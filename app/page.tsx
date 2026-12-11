import Link from "next/link";
import { Fragment, type ReactNode } from "react";

import BrandMark from "@/components/BrandMark";
import CodePane from "@/components/CodePane";
import Footer from "@/components/Footer";
import TiltCard from "@/components/TiltCard";
import { commands, contracts, lintGroups, lints, slides, version } from "@/lib/content";
import { docHref } from "@/lib/docs";
import { inline } from "@/lib/inline";

const sample = slides.find((s) => s.id === "safe");
// The chapter list runs down one column, then the next.
const chapterSplit = Math.ceil(slides.length / 2);

const H2 = "m-0 text-[24px] font-bold leading-[1.15] tracking-tight md:text-[28px]";
const BUTTON = "inline-flex min-h-10 items-center rounded-lg px-4 text-[14.5px] font-semibold no-underline";

const md = (text: string): ReactNode => inline(text).map((n, j) => <Fragment key={j}>{n}</Fragment>);

export default function Home() {
  return (
    <>
      <section className="hero-ground border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16 md:py-24">
          <div>
            <h1 className="m-0 max-w-[15em] text-[36px] font-bold leading-[1.08] tracking-tight text-balance md:text-[54px]">
              Alloy compiles to Luau and keeps every line number.
            </h1>
            <p className="mt-5 mb-0 max-w-[38em] text-[18px] text-ink-2" style={{ textWrap: "pretty" }}>
              Alloy is a strict superset of Luau, so every Luau file is already an Alloy file. It adds structs, enums,
              traits, pattern matching, safe access, async functions, and typed remotes. Each construct compiles to
              fixed Luau on the line where you wrote it, so a stack trace points at your source.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/docs/" className={`${BUTTON} btn-primary`}>
                Read the docs
              </Link>
              <Link href="/play/" className={`${BUTTON} glass`}>
                Open the playground
              </Link>
            </div>
            <p className="mt-6 mb-0 overflow-x-auto whitespace-nowrap font-mono text-[13.5px] text-ink-2">
              <span className="select-none text-muted">$ </span>cargo install alloy-luau alloy-luau-lsp
            </p>
          </div>
          <BrandMark size={220} alt="The Alloy logo: a white A with a purple diamond" className="hidden md:mr-6 md:inline-block" />
        </div>
      </section>

      {sample ? (
        <section className="mx-auto max-w-6xl px-5 pt-16">
          <h2 className={H2}>What the compiler writes</h2>
          <p className="lede mt-3 mb-6">
            The left pane is an Alloy file. The right pane is the Luau that Alloy {version} writes for it. Line 3 on the
            left is line 3 on the right.
          </p>
          <div className="grid overflow-hidden rounded-xl border border-line lg:grid-cols-2">
            <CodePane code={sample.src} mode="alloy" label="Alloy" note="safe.aly" numbers className="rounded-none border-0" />
            <CodePane
              code={sample.emit}
              mode="luau"
              label="Luau"
              note="safe.luau"
              emit
              numbers
              className="rounded-none border-0 border-t border-line lg:border-l lg:border-t-0"
            />
          </div>
          <p className="mt-3 mb-0 text-[14.5px]">
            <Link href={docHref("safe")}>The safe access chapter explains each operator.</Link>
          </p>
        </section>
      ) : null}

      <section id="strict" className="mx-auto max-w-6xl px-5 pt-20">
        <h2 className={H2}>Errors the compiler reports</h2>
        <p className="lede mt-3 mb-6">
          <code>alloy init</code> turns on Luau strict mode, and luau-lsp type-checks the emitted code. The compiler
          adds the checks below. A file that fails one is not written.
        </p>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {contracts.map((c) => (
            <TiltCard key={c.title} className="h-full">
              <article className="glass flex h-full flex-col overflow-hidden rounded-[14px]">
                <div className="p-5">
                  <h3 className="m-0 mb-1.5 text-[17px] font-semibold">{c.title}</h3>
                  <p className="card-copy m-0 text-[14.5px] text-ink-2">{md(c.body)}</p>
                </div>
                <CodePane code={c.code} mode="alloy" className="mt-auto rounded-none border-0 border-t" />
              </article>
            </TiltCard>
          ))}
          <TiltCard className="h-full">
            <article className="glass flex h-full flex-col overflow-hidden rounded-[14px]">
              <div className="p-5">
                <h3 className="m-0 mb-1.5 text-[17px] font-semibold">Lints</h3>
                <p className="card-copy m-0 text-[14.5px] text-ink-2">
                  <code>alloy lint</code> runs {lints.length} lints in {lintGroups.length} groups.{" "}
                  <code>alloy flux --fix</code> applies each rewrite that keeps the program the same.{" "}
                  <Link href={docHref("lints")}>The lint reference</Link> lists them.
                </p>
              </div>
              <CodePane
                code={"local points = { 1, 2, 3 }\n-- warning: prefer_const: `points` is\n-- never assigned again; declare it\n-- `const`"}
                mode="alloy"
                className="mt-auto rounded-none border-0 border-t"
              />
            </article>
          </TiltCard>
        </div>
      </section>

      <section id="chapters" className="mx-auto max-w-6xl px-5 pt-20">
        <h2 className={H2}>The language tour</h2>
        <p className="lede mt-3 mb-6">
          The tour has {slides.length} chapters. Each chapter shows one part of the language beside the Luau it
          compiles to.
        </p>
        {/* One panel, two lists. A diagnostic names a chapter by its
            number, 3.1 to 3.15, so each row carries that number, and
            each column runs in order. */}
        <div className="glass overflow-hidden rounded-[14px]">
          <div className="grid lg:grid-cols-2">
            {[slides.slice(0, chapterSplit), slides.slice(chapterSplit)].map((column, side) => (
              <ul
                key={column[0].id}
                className={`m-0 list-none divide-y divide-line p-0 ${side ? "border-t border-line lg:border-t-0 lg:border-l" : ""}`}
              >
                {column.map((s, j) => (
                  <li key={s.id} className="m-0">
                    <Link
                      href={docHref(s.id)}
                      className="flex gap-3 px-4 py-3 no-underline transition-colors hover:bg-accent-soft/50 focus-visible:-outline-offset-2"
                    >
                      <span className="mt-0.5 w-9 shrink-0 font-mono text-[12.5px] text-muted">
                        3.{side * chapterSplit + j + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <h3
                          className="chapter-title m-0 text-[15px] font-semibold leading-snug text-ink"
                          dangerouslySetInnerHTML={{ __html: s.title }}
                        />
                        <p className="m-0 mt-0.5 text-[13.5px] leading-normal text-ink-2">{s.thesis}</p>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section id="install" className="mx-auto grid max-w-6xl gap-x-12 gap-y-16 px-5 pt-20 lg:grid-cols-2">
        <div>
          <h2 className={H2}>Install</h2>
          <p className="lede mt-3 mb-5">
            Cargo installs the compiler, <code>alloy</code>, and the language server, <code>alloy-lsp</code>.
          </p>
          <CodePane
            code={[
              "cargo install alloy-luau alloy-luau-lsp",
              "alloy init -y    # alloy.toml, .config.luau, and src/",
              "alloy build      # src/**/*.aly to build/**/*.luau",
              "alloy flux       # the compile, the type check, and the lints",
            ].join("\n")}
            mode="sh"
            label="Shell"
          />
          <p className="lede mt-5 mb-0 text-[15px]">
            Each <a href="https://github.com/alloy-luau/alloy/releases">release on GitHub</a> has a zip for each
            platform. The <a href="https://github.com/alloy-luau/extensions">editor extensions</a> start the
            language server from PATH. In the 0.3.0 candidate the server is a command of the compiler,{" "}
            <code>alloy lsp</code>, and Rokit installs it with <code>rokit add alloy-luau/alloy@0.3.0-rc.2</code>.{" "}
            <Link href={docHref("install")}>The install page</Link> has the candidate and the build from source.
          </p>
        </div>
        <div>
          <h2 className={H2}>Commands</h2>
          <p className="lede mt-3 mb-5">
            <code>alloy --help</code> prints this list. <code>alloy doc</code> prints any page of the docs in the
            terminal.
          </p>
          <dl className="glass m-0 divide-y divide-line overflow-hidden rounded-[14px]">
            {commands.map(([name, does]) => (
              <div key={name} className="grid gap-x-4 px-4 py-2.5 sm:grid-cols-[11.5em_minmax(0,1fr)]">
                <dt className="font-mono text-[13px] text-ink">{name}</dt>
                <dd className="card-copy m-0 text-[13.5px] text-ink-2">{md(does)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Footer />
    </>
  );
}
