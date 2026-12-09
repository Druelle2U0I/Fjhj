import type { Metadata } from "next";
import Link from "next/link";
import AllTrainings, { type TrainingItem } from "@/components/AllTrainings";
import PageHero from "@/components/PageHero";
import PageThemeScope from "@/components/PageThemeScope";
import UnlistedTrainingNote from "@/components/UnlistedTrainingNote";
import { fillCounts, pages, services } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Toutes les formations",
  description: fillCounts(pages.allTrainings.seoDescription),
  path: "/formations/toutes",
});

export default function AllTrainingsPage() {
  const items: TrainingItem[] = services.flatMap((service) =>
    service.trainings.map((training) => ({
      title: training.title,
      href: `/formations/${service.slug}/${training.slug}`,
      intro: training.intro,
      duration: training.duration,
      audience: training.audienceShort,
      format: training.format,
      image: training.image ?? service.image,
      imageAlt: training.imageAlt,
      imagePosition: training.image ? training.imagePosition : service.imagePosition,
      sectorTitle: service.title,
      sectorSlug: service.slug,
    })),
  );

  return (
    <PageThemeScope overrides={pages.allTrainings.theme}>
      <PageHero
        eyebrow={pages.allTrainings.eyebrow}
        title={fillCounts(pages.allTrainings.title)}
        description={fillCounts(pages.allTrainings.text)}
        backgroundImage={pages.allTrainings.heroImage}
        imageAlt={pages.allTrainings.heroImageAlt}
        breadcrumb={
          <>
            <Link
              href="/formations"
              className="underline decoration-dotted underline-offset-2 hover:text-accent"
            >
              Formations
            </Link>
            <span className="mx-2">/</span>
            <span>{pages.allTrainings.eyebrow}</span>
          </>
        }
      />

      <section className="overflow-x-clip px-6 pb-12">
        <div className="mx-auto max-w-6xl">
          <AllTrainings
            items={items}
            sectors={services.map((s) => ({ slug: s.slug, title: s.title }))}
            allLabel={pages.allTrainings.allFilter}
            searchPlaceholder={pages.allTrainings.searchPlaceholder}
            emptyText={pages.allTrainings.emptyText}
          />

          <UnlistedTrainingNote />
        </div>
      </section>
    </PageThemeScope>
  );
}
