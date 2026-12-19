import { useEffect, useState, lazy, Suspense } from "react";
import { useParams, Navigate } from "react-router-dom";
import { DELETED_REDIRECTS, MERGED_REDIRECTS } from "@/data/deleted-slugs";
import type { CalculatorConfig } from "@/components/CalculatorTemplate";
import CalculatorTemplate from "@/components/CalculatorTemplate";
import { scienceTemplateBySlug } from "@/data/science";
import NotFound from "./NotFound";
import { categoryLoaders } from "@/lib/category-loaders";

const ScienceCalculator = lazy(() => import("@/components/science/ScienceCalculator"));

const LoadingSkeleton = () => (
  <div className="container mx-auto px-4 py-8 max-w-3xl animate-pulse">
    <div className="h-8 bg-secondary rounded-lg w-2/3 mb-4" />
    <div className="h-4 bg-secondary rounded w-full mb-2" />
    <div className="h-4 bg-secondary rounded w-5/6 mb-8" />
    <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
      <div className="h-10 bg-secondary rounded-lg" />
      <div className="h-10 bg-secondary rounded-lg" />
      <div className="h-12 bg-primary/20 rounded-xl" />
    </div>
  </div>
);

const GenericCalculatorPage = () => {
  const { categorySlug, slug } = useParams<{ categorySlug: string; slug: string }>();
  // undefined = loading, null = not found
  const [config, setConfig] = useState<CalculatorConfig | null | undefined>(undefined);

  useEffect(() => {
    if (!categorySlug || !slug || DELETED_REDIRECTS[slug] || MERGED_REDIRECTS[slug]) return;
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
        setConfig(configs.find((c) => c.slug === slug && c.categorySlug === categorySlug) ?? null);
      })
      .catch(() => {
        if (alive) setConfig(null);
      });
    return () => {
      alive = false;
    };
  }, [categorySlug, slug]);

  // Merged duplicates: client-side redirect to the keeper calculator.
  // (vercel.json handles the 301 at the edge for crawlers.)
  if (slug && MERGED_REDIRECTS[slug]) {
    return <Navigate to={MERGED_REDIRECTS[slug]} replace />;
  }

  // Pruned calculators: client-side redirect to their category page.
  // (vercel.json handles the 301 at the edge for crawlers.)
  if (slug && DELETED_REDIRECTS[slug]) {
    return <Navigate to={`/category/${DELETED_REDIRECTS[slug]}`} replace />;
  }

  // Science Calculator Template override — richer UX for select science calculators.
  if (categorySlug === "science" && slug && scienceTemplateBySlug[slug]) {
    return (
      <Suspense fallback={<LoadingSkeleton />}>
        <ScienceCalculator key={slug} config={scienceTemplateBySlug[slug]} />
      </Suspense>
    );
  }

  if (config === undefined) return <LoadingSkeleton />;
  if (config === null) return <NotFound />;

  return <CalculatorTemplate key={slug} config={config} />;
};

export default GenericCalculatorPage;
