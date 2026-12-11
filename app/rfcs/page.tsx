import type { Metadata } from "next";

import Footer from "@/components/Footer";
import RfcIndex from "@/components/RfcIndex";
import { rfcAreas, rfcPulls, rfcs } from "@/lib/content";

export const metadata: Metadata = {
  title: "RFCs",
  description:
    "The merged Alloy proposals. Each RFC states one change to the syntax, the emit, the standard library, the configuration, or the editor.",
  alternates: { canonical: "/rfcs/" },
  openGraph: {
    title: "Alloy RFCs",
    description: "The merged proposals for each change to the language, and a link to the open ones.",
    url: "/rfcs/",
  },
};

export default function Rfcs() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-14">
        <h1 className="m-0 text-[32px] font-bold leading-[1.1] tracking-tight md:text-[40px]">Alloy RFCs</h1>
        <p className="lede mt-3">
          An RFC is one Markdown file. It says what changes, why, what the compiler emits, and what the change costs. A
          proposal stays open for at least two weeks before it merges.
          {rfcs.length > 1 ? ` The ${rfcs.length} proposals on this page are merged.` : null}
        </p>
        <p className="m-0 text-[14.5px]">
          <a href={rfcPulls}>An open proposal is a pull request on GitHub.</a>
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-10">
        <RfcIndex rfcs={rfcs} areas={rfcAreas} />
      </section>

      <Footer />
    </>
  );
}
