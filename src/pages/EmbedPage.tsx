import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { CalculatorConfig } from "@/components/CalculatorTemplate";
import {
  BmiEmbed,
  EmbedShell,
  GenericEmbed,
  MortgageEmbed,
  PercentageEmbed,
  ScienceEmbed,
} from "@/components/EmbedCalculator";
import { categoryLoaders } from "@/lib/category-loaders";
import { scienceTemplateBySlug } from "@/data/science";
import { DELETED_SLUGS, MERGED_REDIRECTS } from "@/data/deleted-slugs";

// Client side of /embed/<category>/<slug>. The build prerenders every
// embed route with the real calculator in the HTML; this component takes
// over on hydration (generic configs load per category, like the main
// calculator pages). No site shell: App.tsx routes /embed/* outside it.
const EmbedPage = () => {
  const { categorySlug, slug } = useParams<{ categorySlug: string; slug: string }>();
  const [config, setConfig] = useState<CalculatorConfig | null | undefined>(undefined);

  const isFlagship =
    (categorySlug === "finance" && slug === "mortgage-calculator") ||
    (categorySlug === "health" && slug === "bmi-calculator") ||
    (categorySlug === "math" && slug === "percentage-calculator");
  const science =
    categorySlug === "science" && slug ? scienceTemplateBySlug[slug] : undefined;

  useEffect(() => {
    if (!categorySlug || !slug || isFlagship || science) return;
    if (DELETED_SLUGS.has(slug) || MERGED_REDIRECTS[slug]) {
      setConfig(null);
      return;
    }
    let alive = true;
    setConfig(undefined);
    const loader = categoryLoaders[categorySlug];
    if (!loader) {
      setConfig(null);
      return;
    }
    loader()
      .then((configs) => {
        if (!alive) return;
        setConfig(
          configs.find((c) => c.slug === slug && c.categorySlug === categorySlug) ?? null
        );
      })
      .catch(() => {
        if (alive) setConfig(null);
      });
    return () => {
      alive = false;
    };
  }, [categorySlug, slug, isFlagship, science]);

  if (categorySlug === "finance" && slug === "mortgage-calculator") return <MortgageEmbed />;
  if (categorySlug === "health" && slug === "bmi-calculator") return <BmiEmbed />;
  if (categorySlug === "math" && slug === "percentage-calculator") return <PercentageEmbed />;
  if (science) return <ScienceEmbed config={science} />;

  if (config === undefined) {
    return (
      <div className="w-full bg-background min-h-screen px-3 py-4" aria-busy="true">
        <div className="max-w-[720px] mx-auto bg-surface-lowest rounded-xl p-5 shadow-sm animate-pulse">
          <div className="h-6 bg-surface-low rounded w-2/3 mb-4" />
          <div className="h-10 bg-surface-low rounded mb-3" />
          <div className="h-10 bg-surface-low rounded mb-3" />
          <div className="h-16 bg-surface-low rounded" />
        </div>
      </div>
    );
  }

  if (config === null || !categorySlug || !slug) {
    return (
      <EmbedShell
        name="Calculator not found"
        categorySlug={categorySlug ?? "other"}
        slug={slug ?? ""}
        description="This embedded calculator does not exist on TheCalculator.us."
      >
        <p className="text-[14px] text-ink-soft">
          This calculator does not exist. Browse the full list on TheCalculator.us.
        </p>
      </EmbedShell>
    );
  }

  return <GenericEmbed key={slug} config={config} />;
};

export default EmbedPage;
