"use client";

import { useState } from "react";
import type { Sector, Training } from "@/lib/data";
import {
  Card,
  Field,
  ImageField,
  ImagePositionField,
  ListEditor,
  ParagraphsField,
  SmallButton,
} from "./ui";

function emptyTraining(): Training {
  return {
    title: "Nouvelle formation",
    duration: "Nous consulter",
    format: "Intra-entreprise",
    intro: "",
    prerequisites: "Aucun",
    certification: "Attestation de fin de formation",
    programme: [],
    description: [],
    audience: "",
    funding: "",
  };
}

function emptySector(): Sector {
  return {
    title: "Nouveau secteur",
    description: "",
    why: { title: "", text: "" },
    opco: true,
    trainings: [],
  };
}

function TrainingEditor({
  training,
  onChange,
}: {
  training: Training;
  onChange: (training: Training) => void;
}) {
  const set = <K extends keyof Training>(key: K, value: Training[K]) =>
    onChange({ ...training, [key]: value });

  return (
    <div className="grid gap-4">
      <label className="flex items-center gap-3 rounded-lg border border-border px-4 py-3 text-sm">
        <input
          type="checkbox"
          checked={Boolean(training.draft)}
          onChange={(e) => set("draft", e.target.checked || undefined)}
          className="h-4 w-4 accent-[color:var(--accent)]"
        />
        <span>
          <strong>Brouillon</strong> : la formation n&apos;apparaît pas sur le site tant que cette case est
          cochée (décochez-la pour la publier).
        </span>
      </label>
      <Field
        label="Nom de la formation"
        value={training.title}
        onChange={(v) => set("title", v)}
      />
      <Field
        label="Accroche"
        rows={2}
        hint="Phrase courte affichée sur la carte et en haut de la fiche."
        value={training.intro}
        onChange={(v) => set("intro", v)}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Durée (cartes)"
          value={training.duration}
          onChange={(v) => set("duration", v)}
        />
        <Field
          label="Durée détaillée (fiche, facultatif)"
          value={training.durationDetail ?? ""}
          onChange={(v) => set("durationDetail", v || undefined)}
        />
        <Field
          label="Recyclage (facultatif)"
          value={training.recycling ?? ""}
          onChange={(v) => set("recycling", v || undefined)}
        />
        <Field
          label="Modalité"
          value={training.format}
          onChange={(v) => set("format", v)}
        />
        <Field
          label="Prérequis"
          value={training.prerequisites}
          onChange={(v) => set("prerequisites", v)}
        />
        <Field
          label="Effectif (facultatif)"
          value={training.effectif ?? ""}
          onChange={(v) => set("effectif", v || undefined)}
        />
      </div>
      <Field
        label="Validation"
        value={training.certification}
        onChange={(v) => set("certification", v)}
      />

      <Field
        label="Titre pour Google (facultatif)"
        hint="Remplace le titre de la page dans les résultats Google. Laissez vide pour utiliser le nom de la formation."
        value={training.seoTitle ?? ""}
        onChange={(v) => set("seoTitle", v || undefined)}
      />
      <Field
        label="Description pour Google (facultative)"
        rows={2}
        hint="Texte affiché par Google sous le titre de la page. Idéalement 150 caractères environ. Laissez vide pour un texte généré automatiquement."
        value={training.seoDescription ?? ""}
        onChange={(v) => set("seoDescription", v || undefined)}
      />

      <ImageField
        label="Photo de la formation"
        value={training.image}
        onChange={(v) => onChange({ ...training, image: v })}
      />
      {training.image && (
        <>
          <Field
            label="Description de la photo (accessibilité)"
            value={training.imageAlt ?? ""}
            onChange={(v) => set("imageAlt", v || undefined)}
          />
          <ImagePositionField
            label="Cadrage de la photo"
            src={training.image}
            value={training.imagePosition}
            onChange={(v) => set("imagePosition", v)}
          />
        </>
      )}
      <ImageField
        label="Photo du haut de la fiche (paysage, facultative)"
        value={training.heroImage}
        onChange={(v) => onChange({ ...training, heroImage: v })}
      />
      <p className="text-xs text-muted">
        Affichée sur toute la largeur de l&apos;écran : choisissez une photo en paysage d&apos;au moins
        2 400 px de large pour qu&apos;elle reste nette. Sans photo, celle des cartes est reprise.
      </p>
      {training.heroImage && (
        <Field
          label="Description de la photo du haut (accessibilité)"
          value={training.heroImageAlt ?? ""}
          onChange={(v) => set("heroImageAlt", v || undefined)}
        />
      )}

      <ParagraphsField
        label="Objectifs pédagogiques (un par paragraphe, « Être capable de … »)"
        value={training.objectives ?? []}
        onChange={(v) => set("objectives", v)}
      />

      <ParagraphsField
        label="Description"
        value={training.description}
        onChange={(v) => set("description", v)}
      />

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
          Programme
        </p>
        <ListEditor
          items={training.programme}
          onChange={(v) => set("programme", v)}
          createItem={() => ({ title: "Nouveau module", text: "" })}
          addLabel="Ajouter un module"
          titleFor={(m, i) => `${i + 1}. ${m.title}`}
          renderItem={(module, update) => (
            <div className="grid gap-3">
              <Field
                label="Titre du module"
                value={module.title}
                onChange={(v) => update({ ...module, title: v })}
              />
              <Field
                label="Contenu"
                rows={4}
                value={module.text}
                onChange={(v) => update({ ...module, text: v })}
              />
            </div>
          )}
        />
      </div>

      <Field
        label="Public concerné"
        rows={5}
        value={training.audience}
        onChange={(v) => set("audience", v)}
      />
      <Field
        label="Public en quelques mots (affiché sur la carte de la formation)"
        value={training.audienceShort ?? ""}
        onChange={(v) => set("audienceShort", v || undefined)}
      />
      <Field
        label="Financement"
        rows={5}
        value={training.funding}
        onChange={(v) => set("funding", v)}
      />

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
          Questions fréquentes de la fiche (lues par Google)
        </p>
        <ListEditor
          items={training.faq ?? []}
          onChange={(v) => set("faq", v.length > 0 ? v : undefined)}
          createItem={() => ({ question: "Nouvelle question", answer: "" })}
          addLabel="Ajouter une question"
          titleFor={(item, i) => `${i + 1}. ${item.question}`}
          renderItem={(item, update) => (
            <div className="grid gap-3">
              <Field label="Question" value={item.question} onChange={(v) => update({ ...item, question: v })} />
              <Field label="Réponse" rows={4} value={item.answer} onChange={(v) => update({ ...item, answer: v })} />
            </div>
          )}
        />
      </div>
    </div>
  );
}

export default function SectorsEditor({
  sectors,
  onChange,
}: {
  sectors: Sector[];
  onChange: (sectors: Sector[]) => void;
}) {
  const [openSector, setOpenSector] = useState<number | null>(null);
  const [openTraining, setOpenTraining] = useState<number | null>(null);

  const moveSector = (index: number, delta: number) => {
    const target = index + delta;
    if (target < 0 || target >= sectors.length) return;
    const next = [...sectors];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
    setOpenSector(null);
    setOpenTraining(null);
  };

  const updateSector = (index: number, sector: Sector) =>
    onChange(sectors.map((s, i) => (i === index ? sector : s)));

  return (
    <div className="grid gap-4">
      {sectors.map((sector, index) => {
        const open = openSector === index;
        return (
          <Card key={index}>
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setOpenSector(open ? null : index);
                  setOpenTraining(null);
                }}
                className="flex-1 text-left"
              >
                <p className="font-semibold">{sector.title}</p>
                <p className="text-xs text-muted">
                  {sector.trainings.length} formation
                  {sector.trainings.length > 1 ? "s" : ""}
                  {sector.image ? " · photo" : " · pas de photo"}
                </p>
              </button>
              <div className="flex shrink-0 gap-1.5">
                <SmallButton
                  title="Monter"
                  onClick={() => moveSector(index, -1)}
                  disabled={index === 0}
                >
                  ↑
                </SmallButton>
                <SmallButton
                  title="Descendre"
                  onClick={() => moveSector(index, 1)}
                  disabled={index === sectors.length - 1}
                >
                  ↓
                </SmallButton>
                <SmallButton
                  tone="danger"
                  onClick={() => {
                    if (!confirm(`Supprimer le secteur « ${sector.title} » et ses formations ?`))
                      return;
                    onChange(sectors.filter((_, i) => i !== index));
                    setOpenSector(null);
                  }}
                >
                  Supprimer
                </SmallButton>
                <SmallButton onClick={() => setOpenSector(open ? null : index)}>
                  {open ? "Fermer" : "Modifier"}
                </SmallButton>
              </div>
            </div>

            {open && (
              <div className="mt-6 grid gap-5 border-t border-border pt-6">
                <Field
                  label="Nom du secteur"
                  value={sector.title}
                  onChange={(v) => updateSector(index, { ...sector, title: v })}
                />
                <Field
                  label="Texte explicatif"
                  rows={6}
                  hint="Affiché dans l'encart en haut de la page secteur."
                  value={sector.description}
                  onChange={(v) =>
                    updateSector(index, { ...sector, description: v })
                  }
                />
                <Field
                  label="Résumé pour l'accueil"
                  rows={2}
                  hint="Deux lignes maximum, affichées sur la carte du domaine en page d'accueil."
                  value={sector.summary ?? ""}
                  onChange={(v) =>
                    updateSector(index, { ...sector, summary: v || undefined })
                  }
                />
                <Field
                  label="Titre pour Google (facultatif)"
                  hint="Remplace le titre de la page dans les résultats Google. Laissez vide pour utiliser « Formation + nom du secteur »."
                  value={sector.seoTitle ?? ""}
                  onChange={(v) =>
                    updateSector(index, { ...sector, seoTitle: v || undefined })
                  }
                />
                <Field
                  label="Description pour Google (facultative)"
                  rows={2}
                  hint="Texte affiché par Google sous le titre de la page. Idéalement 150 caractères environ. Laissez vide pour un texte généré automatiquement."
                  value={sector.seoDescription ?? ""}
                  onChange={(v) =>
                    updateSector(index, { ...sector, seoDescription: v || undefined })
                  }
                />
                <label className="flex items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={sector.opco}
                    onChange={(e) =>
                      updateSector(index, { ...sector, opco: e.target.checked })
                    }
                    className="h-4 w-4 accent-[color:var(--accent)]"
                  />
                  Afficher la mention « Finançable OPCO » sur les cartes
                </label>

                <ImageField
                  label="Photo de fond du secteur"
                  value={sector.image}
                  onChange={(v) => updateSector(index, { ...sector, image: v })}
                />
                {sector.image && (
                  <>
                    <Field
                      label="Description de la photo (accessibilité)"
                      value={sector.imageAlt ?? ""}
                      onChange={(v) =>
                        updateSector(index, { ...sector, imageAlt: v || undefined })
                      }
                    />
                    <ImagePositionField
                      label="Cadrage de la photo"
                      hint="S'applique aux cartes du domaine (catalogue, accueil). Choisissez la partie de la photo à garder visible, utile si la photo est plus large que haute."
                      src={sector.image}
                      value={sector.imagePosition}
                      onChange={(v) => updateSector(index, { ...sector, imagePosition: v })}
                    />
                    <ImageField
                      label="Photo du haut de la page du domaine (paysage, facultative)"
                      value={sector.heroImage}
                      onChange={(v) => updateSector(index, { ...sector, heroImage: v })}
                    />
                    <p className="text-xs text-muted">
                      Affichée sur toute la largeur de l&apos;écran : choisissez une photo en paysage d&apos;au
                      moins 2 400 px de large pour qu&apos;elle reste nette. Sans photo, celle des cartes est
                      reprise (souvent en portrait, donc floue en grand).
                    </p>
                    {sector.heroImage && (
                      <Field
                        label="Description de la photo du haut (accessibilité)"
                        value={sector.heroImageAlt ?? ""}
                        onChange={(v) => updateSector(index, { ...sector, heroImageAlt: v || undefined })}
                      />
                    )}
                    <ImagePositionField
                      label="Cadrage de la photo en haut de la page du domaine"
                      hint="Aperçu au format réel du haut de page (large bandeau) : choisissez la partie de la photo à garder visible, surtout en hauteur (haut, centre, bas)."
                      src={sector.heroImage || sector.image}
                      // Aperçu au format du haut de page (bandeau large), pas des cartes.
                      aspect="aspect-[12/5]"
                      value={sector.heroImagePosition}
                      onChange={(v) => updateSector(index, { ...sector, heroImagePosition: v })}
                    />
                  </>
                )}

                <div className="grid gap-4 rounded-2xl border border-border bg-surface-2 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-surface-accent">
                    Pourquoi former vos équipes
                  </p>
                  <Field
                    label="Titre"
                    value={sector.why.title}
                    onChange={(v) =>
                      updateSector(index, {
                        ...sector,
                        why: { ...sector.why, title: v },
                      })
                    }
                  />
                  <Field
                    label="Texte"
                    rows={5}
                    value={sector.why.text}
                    onChange={(v) =>
                      updateSector(index, {
                        ...sector,
                        why: { ...sector.why, text: v },
                      })
                    }
                  />
                </div>

                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
                    Pour aller plus loin (réponses aux questions fréquentes de vos clients)
                  </p>
                  <ListEditor
                    items={sector.articles ?? []}
                    onChange={(v) =>
                      updateSector(index, { ...sector, articles: v.length > 0 ? v : undefined })
                    }
                    createItem={() => ({ title: "Nouvelle question", text: "" })}
                    addLabel="Ajouter une entrée"
                    titleFor={(a, i) => `${i + 1}. ${a.title}`}
                    renderItem={(article, update) => (
                      <div className="grid gap-3">
                        <Field
                          label="Titre (sert aussi de question pour Google)"
                          value={article.title}
                          onChange={(v) => update({ ...article, title: v })}
                        />
                        <Field
                          label="Texte"
                          rows={5}
                          value={article.text}
                          onChange={(v) => update({ ...article, text: v })}
                        />
                      </div>
                    )}
                  />
                </div>

                <div className="grid gap-3">
                  <Field
                    label="Zone d'intervention — titre (facultatif, affiché sous les formations)"
                    value={sector.localSeo?.title ?? ""}
                    onChange={(v) =>
                      updateSector(index, {
                        ...sector,
                        localSeo: v || sector.localSeo?.text ? { title: v, text: sector.localSeo?.text ?? "" } : undefined,
                      })
                    }
                  />
                  <Field
                    label="Zone d'intervention — texte"
                    rows={4}
                    value={sector.localSeo?.text ?? ""}
                    onChange={(v) =>
                      updateSector(index, {
                        ...sector,
                        localSeo: v || sector.localSeo?.title ? { title: sector.localSeo?.title ?? "", text: v } : undefined,
                      })
                    }
                  />
                </div>

                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
                    Questions fréquentes (affichées sous les formations, lues par Google)
                  </p>
                  <ListEditor
                    items={sector.faq ?? []}
                    onChange={(v) => updateSector(index, { ...sector, faq: v.length > 0 ? v : undefined })}
                    createItem={() => ({ question: "Nouvelle question", answer: "" })}
                    addLabel="Ajouter une question"
                    titleFor={(item, i) => `${i + 1}. ${item.question}`}
                    renderItem={(item, update) => (
                      <div className="grid gap-3">
                        <Field
                          label="Question"
                          value={item.question}
                          onChange={(v) => update({ ...item, question: v })}
                        />
                        <Field
                          label="Réponse"
                          rows={5}
                          value={item.answer}
                          onChange={(v) => update({ ...item, answer: v })}
                        />
                      </div>
                    )}
                  />
                </div>

                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
                    Formations du secteur
                  </p>
                  <div className="grid gap-3">
                    {sector.trainings.map((training, ti) => {
                      const openT = openTraining === ti;
                      const moveTraining = (delta: number) => {
                        const target = ti + delta;
                        if (target < 0 || target >= sector.trainings.length)
                          return;
                        const next = [...sector.trainings];
                        [next[ti], next[target]] = [next[target], next[ti]];
                        updateSector(index, { ...sector, trainings: next });
                        setOpenTraining(null);
                      };
                      return (
                        <div
                          key={ti}
                          className="rounded-2xl border border-border bg-surface p-4"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => setOpenTraining(openT ? null : ti)}
                              className="flex-1 text-left text-sm font-medium"
                            >
                              {training.title}
                              {training.draft && <span className="ml-2 text-xs font-semibold uppercase text-muted">(brouillon)</span>}
                            </button>
                            <div className="flex shrink-0 gap-1.5">
                              <SmallButton
                                title="Monter"
                                onClick={() => moveTraining(-1)}
                                disabled={ti === 0}
                              >
                                ↑
                              </SmallButton>
                              <SmallButton
                                title="Descendre"
                                onClick={() => moveTraining(1)}
                                disabled={ti === sector.trainings.length - 1}
                              >
                                ↓
                              </SmallButton>
                              <SmallButton
                                tone="danger"
                                onClick={() => {
                                  if (
                                    !confirm(
                                      `Supprimer la formation « ${training.title} » ?`,
                                    )
                                  )
                                    return;
                                  updateSector(index, {
                                    ...sector,
                                    trainings: sector.trainings.filter(
                                      (_, i) => i !== ti,
                                    ),
                                  });
                                  setOpenTraining(null);
                                }}
                              >
                                Supprimer
                              </SmallButton>
                              <SmallButton
                                onClick={() => setOpenTraining(openT ? null : ti)}
                              >
                                {openT ? "Fermer" : "Modifier"}
                              </SmallButton>
                            </div>
                          </div>

                          {openT && (
                            <div className="mt-5 border-t border-border pt-5">
                              <TrainingEditor
                                training={training}
                                onChange={(next) =>
                                  updateSector(index, {
                                    ...sector,
                                    trainings: sector.trainings.map((t, i) =>
                                      i === ti ? next : t,
                                    ),
                                  })
                                }
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => {
                        updateSector(index, {
                          ...sector,
                          trainings: [...sector.trainings, emptyTraining()],
                        });
                        setOpenTraining(sector.trainings.length);
                      }}
                      className="rounded-2xl border border-dashed border-border px-4 py-3 text-sm font-semibold text-muted transition-colors hover:border-surface-accent hover:text-surface-accent"
                    >
                      + Ajouter une formation
                    </button>
                  </div>
                </div>
              </div>
            )}
          </Card>
        );
      })}

      <button
        type="button"
        onClick={() => {
          onChange([...sectors, emptySector()]);
          setOpenSector(sectors.length);
        }}
        className="rounded-2xl border border-dashed border-border px-4 py-3 text-sm font-semibold text-muted transition-colors hover:border-accent hover:text-accent"
      >
        + Ajouter un secteur
      </button>
    </div>
  );
}
