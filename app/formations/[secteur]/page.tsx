import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCarousel from "@/components/ArticleCarousel";
import PageThemeScope from "@/components/PageThemeScope";
import Reveal from "@/components/Reveal";
import SectorFaq from "@/components/SectorFaq";
import TipPopover from "@/components/TipPopover";
import TrainingCard from "@/components/TrainingCard";
import Visual from "@/components/Visual";
import { company, pages, services, telHref } from "@/lib/data";
import { breadcrumbJsonLd, faqJsonLd, jsonLdScript, visibleFaq } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return services.map((service) => ({ secteur: service.slug }));
}

export async function generateMetadata(
  props: PageProps<"/formations/[secteur]">,
): Promise<Metadata> {
  const { secteur } = await props.params;
  const service = services.find((s) => s.slug === secteur);
  if (!service) return {};
  return pageMetadata({
    title: service.seoTitle ?? `Formation ${service.title}`,
    description:
      service.seoDescription ??
      (service.summary ? `${service.title} : ${service.summary}` : service.description),
    path: `/formations/${service.slug}`,
  });
}

export default async function SecteurPage(
  props: PageProps<"/formations/[secteur]">,
) {
  const { secteur } = await props.params;
  const service = services.find((s) => s.slug === secteur);
  if (!service) notFound();

  const count = service.trainings.length;
  const faq = visibleFaq(service.faq);
  const jsonLd = jsonLdScript([
    faqJsonLd(faq),
    breadcrumbJsonLd([
      { name: "Formations", path: "/formations" },
      { name: service.title, path: `/formations/${service.slug}` },
    ]),
  ]);

  return (
    <PageThemeScope overrides={pages.sector.theme}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      {/* Hero : même en-tête que l'accueil, photo plein cadre voilée
          (cadrage réglable dans l'admin). Remonte sous
          l'en-tête (sticky, semi-transparent) pour que la photo continue
          jusqu'en haut de la page au lieu de s'arrêter net dessous. */}
      <section className="page-hero relative -mt-[86px] overflow-hidden px-6 pt-[112px] sm:-mt-[98px] sm:pt-[154px] pt-[126px] pb-16 sm:pt-[154px] sm:pb-24">
        <div className="hero-photo-fade absolute inset-0">
          <Visual
            src={service.heroImage || service.image}
            alt={(service.heroImage && service.heroImageAlt) || service.imageAlt || service.title}
            sizes="100vw"
            priority
            objectPosition={service.heroImage ? service.heroImagePosition || "center" : service.heroImagePosition || service.imagePosition || "center"}
          />
          <div className="absolute inset-0 bg-surface/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/65 via-surface/35 to-surface/45" />
        </div>

        <div className="on-surface relative mx-auto max-w-6xl">
          {/* Sur téléphone, un simple lien retour remplace le fil d'Ariane. */}
          <Link
            href="/formations"
            className="crumbs mb-4 inline-flex items-center gap-1.5 text-sm text-muted hover:text-surface-accent sm:hidden"
          >
            <span aria-hidden="true">←</span> Formations
          </Link>
          <div className="crumbs mb-6 hidden text-sm text-muted sm:block">
            <Link href="/formations" className="underline decoration-dotted underline-offset-2 hover:text-surface-accent">
              Formations
            </Link>
            <span className="mx-2">/</span>
            <span>{service.title}</span>
          </div>

          <p className="eyebrow block text-muted">
            {count} formation{count > 1 ? "s" : ""}
          </p>
          <h1 className="mt-3 max-w-3xl text-[2.3rem] font-bold leading-[1.05] tracking-tight sm:text-5xl">
            {service.title}
          </h1>

          <div className="mt-8 max-w-xl">
            <p className="page-intro line-clamp-4 whitespace-pre-line text-muted sm:line-clamp-none">{service.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link
                href={`/contact?formation=${encodeURIComponent(service.title)}`}
                className="rounded-lg bg-highlight px-5 py-2.5 text-sm font-semibold text-highlight-foreground transition-transform hover:scale-105 sm:px-6 sm:py-3"
              >
                {pages.sector.quoteMainButton}
              </Link>
              <a
                href={telHref(company.phone)}
                className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-surface-accent"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
                </svg>
                {company.phone}
              </a>
              <Link
                href="/formations"
                className="text-sm font-semibold underline underline-offset-4 transition-colors hover:text-surface-accent"
              >
                {pages.sector.catalogueButton}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pourquoi former vos équipes : bande foncée pleine largeur, dans le
          prolongement du fondu foncé de la photo d'en-tête. */}
      <section className="on-surface bg-surface px-6 pb-12 pt-2 sm:pb-16">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="border-l-4 border-surface-accent pl-6 sm:pl-8">
              <p className="eyebrow block text-surface-accent">
                {pages.sector.whyEyebrow}
              </p>
              <h2 className="mt-4 max-w-3xl font-semibold tracking-tight text-xl sm:text-2xl">
                {service.why.title}
              </h2>
              <p className="mt-5 max-w-3xl whitespace-pre-line text-muted">{service.why.text}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Catalogue du secteur */}
      <section id="catalogue" className="scroll-mt-24 px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="font-semibold tracking-tight text-xl sm:text-2xl">
              {pages.sector.listTitle}
            </h2>
          </Reveal>

          <div className="spotlight mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {service.trainings.map((training, i) => (
              <Reveal key={training.slug} delay={(i % 3) * 0.05}>
                <TrainingCard
                  href={`/formations/${service.slug}/${training.slug}`}
                  title={training.title}
                  intro={training.intro}
                  duration={training.duration}
                  audience={training.audienceShort}
                  tag={training.category}
                  image={training.image}
                  imageAlt={training.imageAlt}
                  imagePosition={training.imagePosition}
                  quoteHref={`/contact?formation=${encodeURIComponent(training.title)}`}
                  quoteLabel={pages.sector.quoteButton}
                  sizes="(min-width: 1024px) 75vw, (min-width: 640px) 110vw, 200vw"
                />
              </Reveal>
            ))}
            {/* Financement : carte du même style que l'encart « formation
                absente », en fin de grille (domaines finançables OPCO). */}
            {service.opco && pages.sector.fundingText && (
              <Reveal delay={(count % 3) * 0.05}>
                <div className="on-surface relative flex aspect-[4/5] h-full flex-col items-center justify-center rounded-2xl bg-surface p-6 text-center sm:p-8">
                  {pages.sector.fundingBadge && (
                    <span className="mb-5 inline-flex -rotate-3 items-center rounded-full bg-[var(--badge-bg,var(--accent))] px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-[var(--badge-fg,var(--accent-foreground))] shadow-lg">
                      {pages.sector.fundingBadge}
                    </span>
                  )}
                  <h3 className="font-heading text-lg uppercase leading-tight">
                    {pages.sector.fundingTitle || "Financement"}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{pages.sector.fundingText}</p>
                  <Link
                    href="/financement"
                    className="mt-6 inline-flex rounded-lg bg-highlight px-5 py-2.5 text-sm font-semibold text-highlight-foreground transition-transform hover:scale-105"
                  >
                    {pages.sector.fundingLink || "En savoir plus"}
                  </Link>
                </div>
              </Reveal>
            )}
          </div>

        </div>
      </section>

      {/* Zone d'intervention (H2 + paragraphe), si renseignée. */}
      {service.localSeo?.title && (
        <section className="px-6 pb-14 sm:pb-16">
          <Reveal className="mx-auto max-w-6xl border-t border-border pt-10 sm:pt-12">
            <h2 className="font-semibold tracking-tight text-xl sm:text-2xl">{service.localSeo.title}</h2>
            <p className="mt-4 max-w-3xl whitespace-pre-line text-muted">{service.localSeo.text}</p>
          </Reveal>
        </section>
      )}

      {/* Pour aller plus loin : courts articles toujours visibles (pas une
          FAQ à dérouler), qui répondent à une question que se posent les
          clients de ce domaine. Bande pleine largeur, dans le même esprit
          sombre que la bande « Pourquoi former vos équipes » plus haut. */}
      {service.articles && service.articles.length > 0 && (
        <section className="on-surface bg-surface px-6 py-10 sm:py-14">
          <Reveal className="mx-auto max-w-6xl">
            <ArticleCarousel title="Pour aller plus loin" articles={service.articles} />
          </Reveal>
        </section>
      )}


      {/* Encart final « formation absente » (textes modifiables dans l'admin,
          Pages des domaines → Encadré final). */}
      {/* Même blanc au-dessus et en dessous : la bande sombre « Pour aller
          plus loin », quand elle est présente, n'apporte pas de marge. */}
      <section
        className={`px-6 pb-16 sm:pb-20 ${
          service.articles && service.articles.length > 0 ? "pt-16 sm:pt-20" : "pt-6"
        }`}
      >
        <Reveal className="relative mx-auto max-w-3xl">
          {(pages.sector.customBadge ?? "Sans engagement") && (
            <span className="absolute -top-4 left-1/2 z-10 inline-flex -translate-x-1/2 -rotate-3 items-center rounded-full bg-[var(--badge-bg,var(--accent))] px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-[var(--badge-fg,var(--accent-foreground))] shadow-lg">
              {pages.sector.customBadge ?? "Sans engagement"}
            </span>
          )}
          <div className="on-surface rounded-lg border border-border bg-surface px-6 pb-7 pt-9 text-center shadow-xl shadow-black/10 sm:px-10 sm:pb-8 sm:pt-10">
            <h2 className="text-xl sm:text-2xl">{pages.sector.customTitle}</h2>
            <p className="mx-auto mt-2 max-w-xl whitespace-pre-line text-muted">
              {service.unlistedNote || pages.sector.customText}
            </p>
            <Link
              href={`/contact?formation=${encodeURIComponent(service.title)}`}
              className="mt-5 inline-flex rounded-lg bg-highlight px-6 py-3 text-sm font-semibold text-highlight-foreground transition-transform hover:scale-105"
            >
              {pages.sector.customButton || "Nous contacter"}
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Questions fréquentes : en dernier, après l'encadré « formation
          absente ». */}
      {faq.length > 0 && (
        <section className="px-6 pb-16 sm:pb-20">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2 className="font-semibold tracking-tight text-xl sm:text-2xl">Questions fréquentes</h2>
            </Reveal>
            <div className="mt-6">
              <SectorFaq items={faq} />
            </div>
          </div>
        </section>
      )}

      {/* « Le saviez-vous ? » : flotte en bas à droite pendant le défilement
          jusqu'en bas de la page (placé en dernier). */}
      {service.tip && <TipPopover title={service.tip.title} text={service.tip.text} />}
    </PageThemeScope>
  );
}
