import { BookOpen, Play, Radio, Wrench } from "lucide-react";

const lessons = [
  { icon: Wrench, level: "Débutant", title: "Assemblez votre premier robot", description: "Préparation, pièces, montage mécanique et contrôles essentiels.", duration: "18 min", format: "Vidéo + guide" },
  { icon: Radio, level: "Intermédiaire", title: "Pilotez avec Arduino", description: "Comprenez les broches, les servomoteurs et votre premier programme.", duration: "32 min", format: "Atelier pratique" },
  { icon: BookOpen, level: "Avancé", title: "Créez vos propres automatisations", description: "Capteurs, boucles de contrôle et comportements autonomes.", duration: "45 min", format: "Projet complet" },
];

export default function AcademiePage() {
  return (
    <div className="container mx-auto px-4 py-14 md:py-20">
      <div className="academy-hero">
        <p className="section-kicker">Rocket Academy</p>
        <h1 className="page-title">Apprendre, construire,<br /><span>puis innover.</span></h1>
        <p className="mt-5 max-w-2xl text-foreground/65">Une bibliothèque de tutoriels vidéo et de fiches techniques pour progresser à votre rythme.</p>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {lessons.map((lesson) => {
          const Icon = lesson.icon;
          return (
            <article key={lesson.title} className="lesson-card">
              <div className="flex items-start justify-between">
                <span className="lesson-icon"><Icon size={22} /></span>
                <span className="level-pill">{lesson.level}</span>
              </div>
              <h2 className="mt-8 text-2xl font-black">{lesson.title}</h2>
              <p className="mt-3 text-sm leading-6 text-foreground/60">{lesson.description}</p>
              <div className="mt-8 flex items-center justify-between border-t border-card-border pt-5 text-xs font-bold uppercase tracking-wider text-foreground/50">
                <span>{lesson.duration}</span><span className="flex items-center gap-2"><Play size={14} /> {lesson.format}</span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
