import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ProjectTile } from "@/components/ProjectTile";
import { ProjectGallery } from "@/components/ProjectGallery";
import { getProject, getRelated, type Project } from "@/data/projects";
import { canonicalUrl } from "@/lib/site";

/** "[Client] [Project] — 3D & Motion | Dan Ulv", without doubling a client-name project. */
function projectSeoTitle(project: Project) {
  const name = project.seoName ?? project.title;
  const label =
    name.toLowerCase() === project.client.toLowerCase()
      ? project.client
      : `${project.client} ${name}`;
  return `${label} — 3D & Motion | Dan Ulv`;
}

export const Route = createFileRoute("/$slug")({
  loader: ({ params }): Project => {
    const project = getProject(params.slug);
    if (!project || project.discipline !== "3D" || project.comingSoon) throw notFound();
    return project;
  },
  head: ({ loaderData: project }) => {
    if (!project) return { meta: [{ title: "Project not found — Dan Ulv" }] };
    const title = projectSeoTitle(project);
    return {
      links: [{ rel: "canonical", href: canonicalUrl(`/${project.slug}`) }],
      meta: [
        { title },
        { name: "description", content: project.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: project.summary },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: project.summary },
        ...(project.hero.startsWith("https://")
          ? [
              { property: "og:image", content: project.hero },
              { name: "twitter:image", content: project.hero },
            ]
          : []),
      ],
    };
  },
  component: ThreeDProject,
});

function ThreeDProject() {
  const project: Project = Route.useLoaderData();
  const related = getRelated(project.slug, "3D");

  return (
    <div className="pt-32">
      <section className="mx-auto max-w-[1600px] px-6 md:px-10 pb-12 md:pb-16">
        <Link to="/" hash="work" className="text-eyebrow hover:text-foreground transition-colors">
          ← All projects
        </Link>
        <div className="text-eyebrow mt-10 mb-6">{project.category}</div>
        <h1 className="text-display text-[3.84vw] md:text-[2.16vw] leading-[0.9] opacity-80">
          {project.title}
        </h1>
        <p className="mt-8 max-w-2xl text-muted-foreground">{project.summary}</p>
      </section>

      <section
        aria-label={`${project.title} media`}
        className="mx-auto max-w-[1600px] px-6 md:px-10"
      >
        {project.vimeoId ? (
          <ProjectVideo
            vimeoId={project.vimeoId}
            title={`${project.title} — film`}
            hash={project.vimeoHash}
            autoplay={project.vimeoAutoplay}
          />
        ) : project.hideHero ? null : project.video ? (
          <video
            src={project.video}
            poster={project.hero}
            autoPlay
            muted
            loop
            playsInline
            aria-label={project.title}
            className="w-full h-auto"
          />
        ) : (
          <img src={project.hero} alt={project.title} className="w-full h-auto" />
        )}
        {project.videoPair?.length ? (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.videoPair.map((vimeoId, index) => (
              <ProjectVideo
                key={vimeoId}
                vimeoId={vimeoId}
                title={`${project.title} — animation ${index + 1}`}
                background
                aspect="aspect-[3/4]"
              />
            ))}
          </div>
        ) : null}
        {project.videoRow?.length ? (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.videoRow.map((vimeoId, index) => (
              <ProjectVideo
                key={vimeoId}
                vimeoId={vimeoId}
                title={`${project.title} — animation ${index + 1}`}
                autoplay
              />
            ))}
          </div>
        ) : null}
      </section>

      <section className="mx-auto max-w-[1600px] px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 md:grid-cols-3 gap-10">
        <dl className="space-y-6">
          <div>
            <dt className="text-eyebrow mb-2">Client</dt>
            <dd>{project.client}</dd>
          </div>
          <div>
            <dt className="text-eyebrow mb-2">Role</dt>
            <dd>{project.role.join(" / ")}</dd>
          </div>
        </dl>
        <div className="md:col-span-2">
          <h2 className="text-eyebrow mb-6">About the project</h2>
          <p className="max-w-3xl text-muted-foreground whitespace-pre-line">{project.body}</p>
          {project.credits?.length ? (
            <div className="mt-12 border-t border-border pt-6">
              <h2 className="text-eyebrow mb-6">Credits</h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {project.credits.map((credit, index) => (
                  <div key={`${credit.role}-${index}`}>
                    <dt className="text-eyebrow mb-2">{credit.role}</dt>
                    <dd>{credit.name}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      </section>

      {project.gallery.length > 0 ? (
        <ProjectGallery key={project.slug} title={project.title} images={project.gallery} />
      ) : null}

      <section className="mx-auto max-w-[1600px] px-6 md:px-10 mt-16 md:mt-24">
        <h2 className="text-eyebrow border-t border-border pt-6 mb-10">More projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {related.map((item) => (
            <Link
              key={item.slug}
              to="/$slug"
              params={{ slug: item.slug }}
              className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
            >
              <ProjectTile
                image={item.hero}
                video={item.video}
                title={item.title}
                meta={item.category}
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function ProjectVideo({
  vimeoId,
  title,
  hash,
  background,
  autoplay,
  aspect = "aspect-video",
}: {
  vimeoId: string;
  title: string;
  hash?: string;
  background?: boolean;
  autoplay?: boolean;
  aspect?: string;
}) {
  const query = new URLSearchParams({ title: "0", byline: "0", portrait: "0" });
  if (hash) query.set("h", hash);
  if (background) query.set("background", "1");
  if (autoplay || background) {
    query.set("autoplay", "1");
    query.set("loop", "1");
    query.set("muted", "1");
  }

  return (
    <div className={`relative bg-muted ${aspect}`}>
      <iframe
        src={`https://player.vimeo.com/video/${vimeoId}?${query}`}
        title={title}
        loading={autoplay || background ? "eager" : "lazy"}
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    </div>
  );
}
