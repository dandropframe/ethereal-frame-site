import { createFileRoute } from "@tanstack/react-router";
import { ProjectTile } from "@/components/ProjectTile";
import { projects } from "@/data/projects";
import { canonicalUrl } from "@/lib/site";

export const Route = createFileRoute("/ai")({
  head: () => ({
    links: [{ rel: "canonical", href: canonicalUrl("/ai") }],
    meta: [
      { title: "AI — DAN ULV" },
      {
        name: "description",
        content:
          "Synthography: fashion imagery and video created without physical sets, locations, or a shoot day.",
      },
      { property: "og:title", content: "AI — Dan Ulv" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content: "Synthetic imagery as a direct alternative to traditional production.",
      },
    ],
  }),
  component: AI,
});

const steps = [
  {
    n: "01",
    t: "Share your product photos",
    d: "Send flats, hero shots, or existing e-commerce assets. I work from what you already have.",
  },
  {
    n: "02",
    t: "Pick your models",
    d: "Choose from my curated roster of synthetic models — or brief a custom talent build.",
  },
  {
    n: "03",
    t: "Define your vision",
    d: "Location, styling, mood, framing. Or let me help you define the vision.",
  },
  {
    n: "04",
    t: "I handle everything else",
    d: "Iteration, variation, and long-term extensibility — delivered on your schedule.",
  },
];

function AI() {
  const items = projects.filter((p) => p.discipline === "AI");
  return (
    <div className="pt-32">
      <section className="mx-auto max-w-[1600px] px-6 md:px-10 pb-16 md:pb-24">
        <div className="text-eyebrow mb-8">AI / Synthography</div>
        <h1 className="text-display text-[9.75vw] md:text-[6.75vw] leading-[0.9] opacity-80">
          Fashion imagery
          <br />
          <span className="">without the shoot.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-muted-foreground">
          Synthography replaces or supplements traditional productions when speed, flexibility,
          consistency, or scalability are required, without compromising visual quality or brand
          integrity. Images are art-directed with the same rigor as physical production, while
          allowing for controlled iteration, variation, and long-term extensibility.
        </p>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 md:px-10 mt-8 border-t border-border">
        <div className="text-eyebrow pt-6 mb-10">How it works</div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-16">
          {steps.map((s) => (
            <div key={s.n} className="border-t border-border pt-6">
              <div className="font-mono text-xs text-accent">{s.n}</div>
              <div className="text-display text-2xl mt-4">{s.t}</div>
              <div className="text-sm text-muted-foreground mt-3">{s.d}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 md:px-10 mt-16">
        <div className="text-eyebrow border-t border-border pt-6 mb-10">Selected campaigns</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {items.map((p, i) => (
            <div key={p.slug} className={i === 1 ? "md:mt-16" : ""}>
              <ProjectTile image={p.hero} title={p.title} meta={p.category} aspect="aspect-[3/4]" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
