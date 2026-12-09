import { siteUrl, type FaqItem } from "@/lib/data";

// Données structurées (schema.org) partagées par les pages domaine et
// formation. Elles reprennent uniquement le contenu visible de la page.

// Questions vides retirées : rien n'est balisé qui ne soit affiché.
export function visibleFaq(items?: FaqItem[]): FaqItem[] {
  return (items ?? []).filter((item) => item.question.trim() && item.answer.trim());
}

export function faqJsonLd(items: FaqItem[]) {
  if (items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

// Fil d'Ariane : mêmes étapes que celui affiché en haut de page.
export function breadcrumbJsonLd(steps: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: steps.map((step, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: step.name,
      item: `${siteUrl}${step.path}`,
    })),
  };
}

// Un seul <script> pour plusieurs blocs : les valeurs nulles sont ignorées.
export function jsonLdScript(blocks: (object | null)[]) {
  const list = blocks.filter(Boolean);
  return JSON.stringify(list.length === 1 ? list[0] : list).replace(/</g, "\\u003c");
}
