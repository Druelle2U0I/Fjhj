import Link from "next/link";
import Visual from "@/components/Visual";

// Carte formation : toute la photo mène à la fiche. Titre en haut à gauche,
// description et durée en bas à gauche ; au survol, le bas remonte et un
// grand bouton « Demander un devis » translucide apparaît (comme un bouton
// « Ajouter au panier »). Sans survol possible (écran tactile), il reste
// caché : on ouvre la fiche, qui a son propre bouton devis.
export default function TrainingCard({
  href,
  title,
  intro,
  duration,
  audience,
  tag,
  image,
  imageAlt,
  imagePosition,
  quoteHref,
  quoteLabel,
  // Photo paysage dans une carte portrait : elle s'affiche environ 2,2 fois
  // plus large que la carte, d'où une taille demandée plus grande (netteté).
  sizes = "(min-width: 1024px) 75vw, (min-width: 640px) 110vw, 200vw",
}: {
  href: string;
  title: string;
  intro?: string;
  duration?: string;
  // Public concerné, en quelques mots.
  audience?: string;
  tag?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  quoteHref: string;
  quoteLabel: string;
  sizes?: string;
}) {
  return (
    <article className="zoom-card spotlight-item group relative flex aspect-[4/5] h-full flex-col overflow-hidden rounded-2xl bg-surface">
      <Visual
        src={image}
        alt={imageAlt ?? title}
        sizes={sizes}
        objectPosition={imagePosition}
        className="zoom-img transition-transform duration-700 ease-out group-data-[hover]:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/75" />

      {/* Lien couvrant toute la carte, vers la fiche formation. */}
      <Link href={href} className="absolute inset-0 z-[1]">
        <span className="sr-only">{title}</span>
      </Link>

      <div className="pointer-events-none relative p-5">
        {tag && (
          <span className="domain-tag mb-3 inline-flex w-fit rounded-full border border-white/15 px-3 py-1 text-xs font-semibold">
            {tag}
          </span>
        )}
        <h3 className="font-heading text-sm uppercase leading-tight text-white sm:text-base">{title}</h3>
      </div>

      <div className="pointer-events-none relative mt-auto p-5 translate-y-[4.25rem] transition-transform duration-500 ease-out group-data-[hover]:translate-y-0 group-focus-within:translate-y-0">
        {intro && <p className="line-clamp-2 whitespace-pre-line text-sm text-white/85">{intro}</p>}
        {duration && <p className="mt-2 text-sm font-semibold text-white">{duration}</p>}
        {audience && (
          <p className="mt-1 text-xs text-white/80">
            <span className="sr-only">Public : </span>
            {audience}
          </p>
        )}
        <Link
          href={quoteHref}
          className="quote-pill pointer-events-none relative z-[2] mt-4 flex w-full items-center justify-center rounded-full px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] opacity-0 transition-opacity duration-500 group-data-[hover]:pointer-events-auto group-data-[hover]:opacity-100 group-data-[hover]:backdrop-blur-md group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-focus-within:backdrop-blur-md"
        >
          {quoteLabel}
        </Link>
      </div>
    </article>
  );
}
