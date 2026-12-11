import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Fragment } from "react";

import Footer from "@/components/Footer";
import Markdown from "@/components/Markdown";
import { RfcMeta } from "@/components/RfcIndex";
import { rfc, rfcBody, rfcSource, rfcs } from "@/lib/content";
import { inline } from "@/lib/inline";

type Props = { params: Promise<{ slug: string }> };

// A static export needs at least one path for a dynamic route. Until
// the first RFC merges there is none, so the route builds one page that
// answers with the 404.
export function generateStaticParams() {
  return rfcs.length > 0 ? rfcs.map((r) => ({ slug: r.slug })) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const found = rfc(slug);

  if (!found) return { title: "RFC" };

  const title = found.title.replace(/`/g, "");

  return {
    title,
    description: found.summary,
    alternates: { canonical: `/rfcs/${slug}/` },
    openGraph: { title: `${title} · Alloy RFC`, description: found.summary, url: `/rfcs/${slug}/` },
  };
}

export default async function RfcPage({ params }: Props) {
  const { slug } = await params;
  const found = rfc(slug);

  if (!found) notFound();

  return (
    <>
      <header className="mx-auto max-w-[860px] border-b border-line px-5 pt-10 pb-8">
        <p className="m-0 text-[13.5px]">
          <Link href="/rfcs/" className="text-muted no-underline hover:text-ink">
            ← Every RFC
          </Link>
        </p>
        <h1 className="mt-3 mb-3 text-[30px] font-bold leading-[1.1] tracking-tight md:text-[38px]">
          {inline(found.title).map((n, j) => (
            <Fragment key={j}>{n}</Fragment>
          ))}
        </h1>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <RfcMeta rfc={found} />
          <a href={rfcSource(found.slug)} className="text-[13.5px] sm:ml-auto">
            The file on GitHub
          </a>
        </div>
      </header>

      <article className="mx-auto max-w-[860px] px-5 py-10">
        <Markdown text={rfcBody(found.markdown)} />
      </article>

      <Footer />
    </>
  );
}
