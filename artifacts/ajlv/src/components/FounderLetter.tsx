import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Quote } from "lucide-react";

interface FounderLetterProps {
  open: boolean;
  onClose: () => void;
}

export default function FounderLetter({ open, onClose }: FounderLetterProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setProgress(0);
      return;
    }
    const el = scrollRef.current;
    if (!el) return;

    const update = () => {
      const max = el.scrollHeight - el.clientHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (el.scrollTop / max) * 100)) : 0;
      setProgress(pct);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const remaining = Math.max(0, 100 - Math.round(progress));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] bg-primary/95 backdrop-blur-xl"
          data-testid="modal-founder-letter"
        >
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-0 bottom-0 sm:inset-4 sm:rounded-lg bg-[#F8F5EF] text-[#0D2B55] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Sticky top bar with progress */}
            <div className="sticky top-0 z-20 bg-[#F8F5EF]/95 backdrop-blur-sm border-b border-[#0D2B55]/10">
              <div className="flex items-center justify-between px-5 sm:px-8 py-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-2 h-2 rounded-full bg-[#C9A84C] shrink-0" />
                  <span className="uppercase tracking-[0.25em] text-[10px] sm:text-xs font-semibold text-[#0D2B55]/70 truncate">
                    Lettre de la Fondatrice
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className="hidden sm:inline text-xs font-medium text-[#0D2B55]/60 tabular-nums"
                    data-testid="text-reading-progress"
                  >
                    {remaining === 0 ? "Lecture terminée" : `${remaining}% restant`}
                  </span>
                  <button
                    onClick={onClose}
                    className="w-10 h-10 -mr-2 flex items-center justify-center rounded-full text-[#0D2B55] hover:bg-[#0D2B55]/5 transition-colors"
                    aria-label="Fermer la lettre"
                    data-testid="button-close-letter"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              {/* Progress bar */}
              <div className="h-[3px] w-full bg-[#0D2B55]/10 relative overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#C9A84C] to-[#E2C66A] origin-left"
                  style={{ width: `${progress}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  data-testid="bar-reading-progress"
                />
              </div>
              {/* Mobile progress text */}
              <div className="sm:hidden px-5 pb-2 pt-1.5">
                <span className="text-[10px] uppercase tracking-widest font-medium text-[#0D2B55]/50 tabular-nums">
                  {remaining === 0 ? "Lecture terminée" : `${remaining}% restant`}
                </span>
              </div>
            </div>

            {/* Scrollable letter content */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto overscroll-contain scroll-smooth"
              data-testid="container-letter-scroll"
            >
              <article className="max-w-2xl mx-auto px-6 sm:px-10 py-10 sm:py-16">
                {/* Eyebrow */}
                <div className="flex justify-center mb-6">
                  <span className="px-3 py-1 border border-[#C9A84C]/40 text-[#0D2B55] uppercase tracking-[0.3em] text-[10px] font-semibold bg-[#C9A84C]/10">
                    Manifeste
                  </span>
                </div>

                {/* Title */}
                <h1 className="font-serif text-3xl sm:text-5xl leading-[1.15] font-bold text-center mb-4 text-[#0D2B55]">
                  Du deuil à l'unité
                </h1>
                <p className="font-serif text-lg sm:text-2xl italic text-center text-[#0D2B55]/70 mb-10">
                  Un pacte pour notre jeunesse et notre fierté communautaire
                </p>

                {/* Author chip */}
                <div className="flex items-center justify-center gap-3 mb-12 pb-10 border-b border-[#0D2B55]/15">
                  <div className="w-12 h-12 rounded-full bg-[#0D2B55] text-[#C9A84C] flex items-center justify-center font-serif font-bold text-lg">
                    AD
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-sm text-[#0D2B55]">Anne Dorette Djikou</p>
                    <p className="text-xs text-[#0D2B55]/60">Fondatrice — Femme, Maman, Sentinelle</p>
                  </div>
                </div>

                {/* Opening */}
                <p className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold mb-4">
                  À vous toutes et tous
                </p>
                <p className="font-serif text-lg sm:text-xl leading-relaxed text-[#0D2B55]/90 mb-6">
                  Chers membres de notre groupement Baloum — arrondissement de Penka-Michel,
                  département de la Menoua, province de l'Ouest, pays Kamerun et au-delà — en vos
                  rangs, titres, statuts et cœurs unis,
                </p>

                <p className="text-base sm:text-lg leading-relaxed text-[#0D2B55]/85 mb-6">
                  En tant que femme et maman, je m'adresse à vous le cœur ouvert. Chaque drame qui
                  nous touche — dans nos familles, nos quartiers, nos communes, notre communauté —
                  nous rappelle une vérité simple : <em>ce qui arrive à l'un d'entre nous nous
                  concerne tous</em>. Nous n'avons plus le droit de penser que « c'est chez le voisin ».
                </p>

                {/* Section: Ce qui nous unit */}
                <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-14 mb-5 text-[#0D2B55]">
                  Ce qui nous unit
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-[#0D2B55]/85 mb-6">
                  La perte d'un des nôtres doit nous rassembler — non dans la résignation, mais dans
                  une indignation lucide et des solutions concrètes. Comme l'a si justement proposé
                  ma mère Magni, repensons nos calendriers : organisons l'enterrement et les
                  funérailles le même jour, le même week-end, ou au plus tard dans la même semaine.
                </p>
                <p className="text-base sm:text-lg leading-relaxed text-[#0D2B55]/85 mb-6">
                  Je tiens à exprimer mes respectueux hommages au Patriarche{" "}
                  <strong className="font-semibold">NKUEKEMGANG</strong>, dit Honorable{" "}
                  <strong className="font-semibold">NGUENEVIT</strong>, pour ses réponses éclairantes
                  sur nos défis traditionnels et sociaux. Oui, nous devons honorer nos Us &
                  Coutumes. À quel niveau ? La question mérite un débat profond, qu'il vous plaise.
                </p>

                {/* Section: Les bonnes questions */}
                <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-14 mb-5 text-[#0D2B55]">
                  Les bonnes questions
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-[#0D2B55]/85 mb-6">
                  Posons-nous ensemble : <strong>pourquoi</strong>, <strong>où</strong>,{" "}
                  <strong>qui</strong>, <strong>quand</strong> et <strong>comment</strong>{" "}
                  construisons-nous notre identité et notre culture ?
                </p>

                {/* Pull quote */}
                <figure className="my-12 px-6 sm:px-10 py-8 border-l-4 border-[#C9A84C] bg-[#0D2B55]/[0.03] relative">
                  <Quote className="absolute -top-3 left-4 w-6 h-6 text-[#C9A84C] bg-[#F8F5EF] p-1" />
                  <p className="font-serif text-xl sm:text-2xl italic leading-snug text-[#0D2B55]">
                    Un peuple qui ne se bat pas pour sa jeunesse perd son point d'appui, sa raison
                    d'être, sa fierté, son héritage à transmettre.
                  </p>
                  <figcaption className="mt-4 text-sm text-[#0D2B55]/60">
                    Notre jeunesse est notre force vive. C'est pour elle, et avec elle, que nous
                    bâtissons.
                  </figcaption>
                </figure>

                {/* The Pact */}
                <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-14 mb-5 text-[#0D2B55]">
                  Le Pacte que je vous propose
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-[#0D2B55]/85 mb-6">
                  Je vous propose aujourd'hui, humblement, un <strong>Pacte Communautaire</strong>.
                  Joignez-vous à moi pour transformer notre peine en action. Lisez, signez, et
                  avançons ensemble.
                </p>

                <p className="font-serif italic text-[#0D2B55]/70 mb-2">Avec respect et espoir,</p>
                <p className="font-serif text-lg font-bold text-[#0D2B55]">Anne Dorette Djikou</p>
                <p className="text-sm text-[#0D2B55]/60 mb-12">
                  Femme, Maman, Sentinelle de notre communauté
                </p>

                {/* CHARTE */}
                <div className="my-16 border-t-2 border-[#C9A84C]/40 pt-12">
                  <p className="text-center text-xs uppercase tracking-[0.35em] text-[#C9A84C] font-semibold mb-4">
                    La Charte
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-center text-[#0D2B55] mb-3">
                    Pacte Communautaire
                  </h2>
                  <p className="font-serif italic text-center text-[#0D2B55]/70 mb-12">
                    « Du Deuil à l'Unité »
                  </p>

                  <h3 className="font-serif text-xl font-bold text-[#0D2B55] mb-3 uppercase tracking-wide">
                    Préambule
                  </h3>
                  <p className="text-base sm:text-lg leading-relaxed text-[#0D2B55]/85 mb-10">
                    Nous, membres de cette communauté, reconnaissons que nos rites, nos valeurs et
                    notre jeunesse sont le cœur battant de notre identité. Face aux drames qui nous
                    frappent, nous choisissons l'unité, la simplicité et l'action plutôt que
                    l'indifférence ou le faste vain. Ce pacte n'est pas matériel : il est
                    identitaire et culturel. Il est notre engagement solennel.
                  </p>

                  <h3 className="font-serif text-xl font-bold text-[#0D2B55] mb-6 uppercase tracking-wide">
                    Nos engagements
                  </h3>

                  {[
                    {
                      title: "Simplicité et dignité dans le deuil",
                      items: [
                        "Enterrement et funérailles organisés le même jour autant que possible, pour honorer le défunt sans alourdir les familles.",
                        "Priorité à la prière, à l'écoute et à la solidarité, loin du paraître et des dépenses excessives.",
                      ],
                    },
                    {
                      title: "Implication systématique de la jeunesse",
                      items: [
                        "Un comité jeunes coordonne la logistique de solidarité (visites, collecte, soutien aux familles).",
                        "Les jeunes recueillent et transmettent les histoires des anciens et des défunts, pour forger notre mémoire vivante.",
                      ],
                    },
                    {
                      title: "Espaces de parole réguliers",
                      items: [
                        "Après chaque deuil ou actualité forte, un cercle intergénérationnel (anciens, femmes, jeunes) pour un retour d'expérience : « Que changeons-nous pour la prochaine fois ? »",
                        "Rendez-vous citoyen mensuel pour nommer nos drames et co-construire nos solutions.",
                      ],
                    },
                    {
                      title: "Transmission de notre héritage",
                      items: [
                        "Documenter nos valeurs et rites : « Comment faisait-on avant, et pourquoi ? »",
                        "Co-créer avec les jeunes ce que nous gardons, simplifions ou réinventons.",
                        "Former des leaders jeunes pour porter notre culture avec fierté, ici et dans la diaspora.",
                      ],
                    },
                    {
                      title: "Rôle des femmes et des mamans",
                      items: [
                        "Cercles de mères pour initier et veiller à l'application de ce pacte.",
                        "Être les sentinelles de l'indignation juste et des propositions concrètes.",
                      ],
                    },
                  ].map((engagement, i) => (
                    <div key={i} className="mb-8 flex gap-5">
                      <div className="shrink-0 w-10 h-10 rounded-full bg-[#0D2B55] text-[#C9A84C] flex items-center justify-center font-serif font-bold">
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-serif text-lg sm:text-xl font-bold text-[#0D2B55] mb-3">
                          {engagement.title}
                        </h4>
                        <ul className="space-y-2">
                          {engagement.items.map((item, j) => (
                            <li
                              key={j}
                              className="text-base leading-relaxed text-[#0D2B55]/80 pl-4 border-l-2 border-[#C9A84C]/30"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}

                  {/* Modalités */}
                  <h3 className="font-serif text-xl font-bold text-[#0D2B55] mt-12 mb-6 uppercase tracking-wide">
                    Modalités pratiques
                  </h3>
                  <div className="space-y-4 mb-12">
                    {[
                      {
                        label: "Signature",
                        text:
                          "Commentez « Je signe le Pacte » sous ce message, ou contactez-moi en privé.",
                      },
                      {
                        label: "Première action",
                        text:
                          "Réunion virtuelle dans les 7 à 10 jours pour traiter un cas concret (prochaine initiative jeunesse / communautaire).",
                      },
                      {
                        label: "Suivi",
                        text:
                          "Groupe WhatsApp dédié « Pacte Unité Jeunesse / Communauté » pour partager avancées et défis.",
                      },
                    ].map((mod, i) => (
                      <div
                        key={i}
                        className="p-5 bg-white border border-[#0D2B55]/10 shadow-sm"
                      >
                        <p className="text-xs uppercase tracking-widest font-semibold text-[#C9A84C] mb-1">
                          {mod.label}
                        </p>
                        <p className="text-base text-[#0D2B55]/85 leading-relaxed">{mod.text}</p>
                      </div>
                    ))}
                  </div>

                  {/* Devise */}
                  <div className="my-14 text-center">
                    <p className="text-xs uppercase tracking-[0.3em] text-[#0D2B55]/50 mb-4">
                      Notre devise
                    </p>
                    <p className="font-serif text-xl sm:text-2xl italic leading-snug text-[#0D2B55] max-w-xl mx-auto">
                      « Un peuple uni se bat pour sa jeunesse. Sa jeunesse porte son héritage.
                      Ensemble, nous sommes fiers. »
                    </p>
                  </div>

                  {/* Signature finale */}
                  <div className="border-t border-[#0D2B55]/15 pt-8 text-center">
                    <p className="text-sm text-[#0D2B55]/60 mb-2">Signé ce 10.03.2026</p>
                    <p className="font-serif text-lg font-bold text-[#0D2B55]">
                      Anne Dorette Djikou
                    </p>
                    <p className="text-sm text-[#0D2B55]/60 mb-6">Initiatrice</p>
                    <p className="text-sm text-[#0D2B55]/60 italic">…et tous les signataires.</p>
                  </div>

                  <p className="mt-12 text-center text-sm text-[#0D2B55]/60 italic leading-relaxed">
                    Ce pacte est vivant : adaptez-le, enrichissez-le, partagez-le largement pour
                    qu'il devienne notre force.
                  </p>
                </div>

                {/* Closing prayer */}
                <div className="mt-16 mb-8 p-8 bg-[#0D2B55] text-[#F8F5EF] -mx-6 sm:mx-0 sm:rounded">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#C9A84C] mb-4 text-center">
                    Mot de clôture
                  </p>
                  <p className="font-serif text-base sm:text-lg leading-relaxed italic text-[#F8F5EF]/90">
                    Je vous remercie infiniment, et je prie Dieu Tout-Puissant ainsi que nos
                    Ancêtres Originels Méritants — qui nous ont menés jusqu'à cet instant — de nous
                    envoyer l'esprit de discernement pour prendre les bonnes décisions, passer
                    intentionnellement à l'acte, et surtout rester unis face à l'adversité, quelle
                    qu'elle soit. Notre meilleure maîtresse reste la Résilience.
                  </p>
                </div>

                {/* Sign CTA */}
                <div className="mt-12 text-center">
                  <button
                    onClick={onClose}
                    className="inline-flex items-center justify-center px-8 py-4 bg-[#C9A84C] hover:bg-[#0D2B55] hover:text-[#C9A84C] text-[#0D2B55] font-semibold tracking-wide uppercase text-sm transition-colors"
                    data-testid="button-sign-pact"
                  >
                    Je signe le Pacte
                  </button>
                  <p className="mt-4 text-xs text-[#0D2B55]/50 uppercase tracking-widest">
                    Fin de la lettre
                  </p>
                </div>
              </article>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
