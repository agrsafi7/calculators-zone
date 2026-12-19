import { useState } from "react";
import { Check, Code2, Copy } from "lucide-react";
import { embedPath, embedSnippet } from "@/lib/embed";

const HEIGHTS = [480, 600, 760, 900];

/**
 * "Embed this calculator" box shown on calculator pages: a copyable
 * iframe snippet pointing at the compact /embed/ view, with an
 * attribution link back to this page included in the snippet.
 */
const EmbedSnippet = ({
  name,
  categorySlug,
  slug,
  defaultHeight = 600,
}: {
  name: string;
  categorySlug: string;
  slug: string;
  defaultHeight?: number;
}) => {
  const [height, setHeight] = useState(defaultHeight);
  const [copied, setCopied] = useState(false);
  const snippet = embedSnippet(name, categorySlug, slug, height);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (permissions/insecure context): the textarea
      // below is selectable, so the user can still copy by hand.
      const el = document.getElementById(`embed-snippet-${slug}`) as HTMLTextAreaElement | null;
      el?.focus();
      el?.select();
    }
  };

  return (
    <section
      aria-label={`Embed the ${name} on your website`}
      className="mt-8 bg-surface-lowest rounded-xl p-6 shadow-sm"
    >
      <h2 className="font-display text-[18px] font-semibold text-ink mb-1 flex items-center gap-1.5">
        <Code2 size={18} className="text-primary" />
        Embed this calculator
      </h2>
      <p className="text-[14px] text-ink-soft mb-4">
        Add the {name} to your own website or blog for free. Paste this code into your page —
        the calculator works right inside it, with a small credit link to TheCalculator.us.
        Please keep the credit link in place.
      </p>
      <label className="sr-only" htmlFor={`embed-snippet-${slug}`}>
        Embed code for the {name}
      </label>
      <textarea
        id={`embed-snippet-${slug}`}
        readOnly
        rows={3}
        value={snippet}
        onFocus={(e) => e.target.select()}
        className="w-full px-3 py-2 rounded-lg bg-surface-low font-numeric text-[12px] text-ink focus:outline-none focus:ring-2 focus:ring-primary resize-y"
      />
      <div className="flex flex-wrap items-center gap-3 pt-3">
        <button
          type="button"
          onClick={copy}
          className="bg-primary text-white font-display text-[14px] font-semibold py-1.5 px-5 rounded-lg hover:bg-tealbright transition-all flex items-center gap-1.5 shadow-sm"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? "Copied" : "Copy embed code"}
        </button>
        <label className="text-[13px] text-ink-soft flex items-center gap-1.5">
          Height
          <select
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="px-2 py-1.5 rounded-lg bg-surface-low text-[13px] font-numeric text-ink focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {HEIGHTS.map((h) => (
              <option key={h} value={h}>
                {h}px
              </option>
            ))}
          </select>
        </label>
        <a
          href={embedPath(categorySlug, slug)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[13px] font-medium text-link hover:underline"
        >
          Preview the embedded calculator
        </a>
      </div>
    </section>
  );
};

export default EmbedSnippet;
