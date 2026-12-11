import type { Mode } from "@/lib/paint";
import { paintBlock } from "@/lib/tm";

type Props = {
  code: string;
  mode?: Mode;
  /** The caption: a language and a file name. */
  label?: string;
  note?: string;
  /** The emitted-Luau look, lighter than a source pane. */
  emit?: boolean;
  numbers?: boolean;
  className?: string;
};

/** The file icon a caption shows: Alloy's own marks for its three file
 *  kinds, and the Charmed Icons set (MIT, littensy/charmed-icons) for
 *  Luau and the plain formats. */
function iconFor(mode: Mode, note?: string): { src: string; alt: string } | null {
  const name = note ?? "";

  if (name.endsWith(".d.aly")) return { src: "/d-aly-symbol.png", alt: "" };
  if (name.endsWith(".alx")) return { src: "/alx-symbol.png", alt: "" };
  if (mode === "alloy" || mode === "alx") return { src: "/aly-symbol.png", alt: "" };
  if (name.endsWith(".d.luau")) return { src: "/icons/luau-def.svg", alt: "" };
  if (name === ".luaurc" || name.endsWith(".config.luau")) return { src: "/icons/luau-config.svg", alt: "" };
  if (mode === "luau") return { src: "/icons/luau.svg", alt: "" };
  if (mode === "toml") return { src: "/alloy-toml-symbol.png", alt: "" };
  if (mode === "json") return { src: "/icons/json.svg", alt: "" };
  if (mode === "sh") return { src: "/icons/shell.svg", alt: "" };

  return { src: "/icons/text.svg", alt: "" };
}

/** One code block, painted, with an optional caption bar. The
 *  grammar runs here, on the server, so no page ships a tokenizer. */
export default async function CodePane({
  code,
  mode = "alloy",
  label,
  note,
  emit = false,
  numbers = false,
  className = "",
}: Props) {
  const html = await paintBlock(code, mode, numbers);

  return (
    <div className={`overflow-hidden rounded-[10px] border border-line ${className}`}>
      {label ? (
        <div
          className={`flex items-center justify-between px-4 py-2 text-[12.5px] font-medium text-ink-2 ${
            emit ? "bg-code-emit" : "bg-code-bg"
          } border-b border-line`}
        >
          <span className="flex items-center gap-2">
            {(() => {
              const icon = iconFor(mode, note);

              return icon ? <img src={icon.src} alt={icon.alt} width={14} height={14} className="inline-block" aria-hidden="true" /> : null;
            })()}
            {label}
          </span>
          {note ? <span className="font-mono text-[12px] font-normal text-muted">{note}</span> : null}
        </div>
      ) : null}
      <pre
        className={`code ${emit ? "emit" : ""}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
