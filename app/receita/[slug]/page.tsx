import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { recipes, recipeImg } from "@/lib/data";
import { formatPtBrAmount } from "@/lib/shopping";
import RecipeView from "@/components/RecipeView";

export const dynamicParams = false;
export function generateStaticParams() {
  return recipes.map((r) => ({ slug: r.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const r = recipes.find((x) => x.slug === slug);
  return r ? { title: `${r.title} — NATAL À MESA`, description: r.desc } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const r = recipes.find((x) => x.slug === slug);
  if (!r) notFound();
  const ld = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: r.title,
    description: r.desc,
    image: recipeImg(r.slug),
    prepTime: `PT${r.active}M`,
    totalTime: `PT${r.total}M`,
    recipeYield: `${r.baseServings} porções`,
    recipeCategory: r.cat,
    recipeIngredient: r.ings.map((i) => `${formatPtBrAmount(i.quantity, i.unit)} ${i.name}`),
    ...(r.free ? { recipeInstructions: r.steps.map((s) => ({ "@type": "HowToStep", text: s.t })) } : {}),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <RecipeView r={r} image={recipeImg(r.slug)} />
    </>
  );
}
