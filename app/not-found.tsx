import type { Metadata } from "next";
import Link from "next/link";

import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-20">
        <h1 className="m-0 text-[32px] font-bold leading-[1.1] tracking-tight md:text-[40px]">This page does not exist</h1>
        <p className="lede mt-3">
          The address is wrong, or the page moved. The docs were one page once, and each subject has its own page now.
        </p>
        <p className="m-0 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          <Link href="/">The home page</Link>
          <Link href="/docs/">The docs, with a search box</Link>
        </p>
      </section>
      <Footer />
    </>
  );
}
