import Link from "next/link";

import BrandMark from "@/components/BrandMark";
import { version } from "@/lib/content";

const LINKS: [string, string][] = [
  ["Docs", "/docs/"],
  ["Playground", "/play/"],
  ["RFCs", "/rfcs/"],
  ["GitHub", "https://github.com/alloy-luau"],
  ["Discord", "https://discord.gg/3QWn9ZTcxC"],
];

/** The foot of a page: the mark, the release the pages describe, and
 *  the links of the top bar by name. */
export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-[13.5px] text-muted md:flex-row md:items-center md:gap-6">
        <span className="flex items-center gap-2 font-bold text-white">
          <BrandMark size={18} />
          Alloy
        </span>
        <p className="m-0">These pages describe Alloy {version}. Alloy is open source under the MIT license.</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 md:ml-auto">
          {LINKS.map(([label, href]) =>
            href.startsWith("/") ? (
              <Link key={href} href={href} className="text-ink-2 no-underline hover:text-ink">
                {label}
              </Link>
            ) : (
              <a key={href} href={href} className="text-ink-2 no-underline hover:text-ink">
                {label}
              </a>
            ),
          )}
        </nav>
      </div>
    </footer>
  );
}
