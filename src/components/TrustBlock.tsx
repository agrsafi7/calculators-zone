import { Link } from "react-router-dom";
import {
  SITE_AUTHOR,
  CONTENT_UPDATED_ISO,
  CONTENT_UPDATED_LABEL,
  type TrustSource,
} from "@/data/site-trust";

// Author + last-updated + sources block rendered at the foot of guide,
// health, and finance pages (template-level, SEO Steps 1+2). The author is
// the publisher named on the About page; no credentials are claimed.
const TrustBlock = ({
  sources,
  disclaimer,
}: {
  sources: TrustSource[];
  disclaimer?: string;
}) => (
  <section
    aria-label="About this content"
    className="mt-8 border-t border-surface-container pt-6"
  >
    <h2 className="font-display text-[18px] font-semibold text-ink mb-3">
      About this content
    </h2>
    <div className="text-[12px] text-ink-soft space-y-3 leading-relaxed">
      <p>
        Published by{" "}
        <Link to={SITE_AUTHOR.aboutPath} className="text-link hover:underline font-medium">
          {SITE_AUTHOR.name}
        </Link>
        , {SITE_AUTHOR.role}. Last updated{" "}
        <time dateTime={CONTENT_UPDATED_ISO}>{CONTENT_UPDATED_LABEL}</time>.{" "}
        {sources.length > 0
          ? "Formulas and reference ranges are checked against the published sources below, and corrections"
          : "Formulas are checked against known reference values, and corrections"}{" "}
        reported through our{" "}
        <Link to="/contact" className="text-link hover:underline font-medium">
          contact page
        </Link>{" "}
        are verified against known reference values before they go live.
      </p>
      {sources.length > 0 && (
        <div>
          <p className="font-medium text-ink mb-1">Sources</p>
          <ul className="list-disc pl-5 space-y-1">
            {sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link hover:underline"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {disclaimer && <p>{disclaimer}</p>}
    </div>
  </section>
);

export default TrustBlock;
