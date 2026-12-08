import { useEffect, useRef, useState } from "react";

type Props = {
  image: string;
  /** Optional looping video; `image` is then used as its poster. */
  video?: string;
  title: string;
  meta?: string;
  aspect?: string;
  imagePosition?: string;
  /** Teaser tile: shows "Coming soon" on hover */
  comingSoon?: boolean;
};

export function ProjectTile({
  image,
  video,
  title,
  meta,
  aspect = "aspect-[4/3]",
  imagePosition = "center",
  comingSoon = false,
}: Props) {
  const mediaClass =
    "absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105";
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), {
      threshold: 0.15,
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`group block transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <div className={`relative overflow-hidden bg-muted ${aspect}`}>
        {video ? (
          <video
            src={video}
            poster={image}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label={title}
            className={mediaClass}
            style={{ objectPosition: imagePosition }}
          />
        ) : (
          <img
            src={image}
            alt={title}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            className={mediaClass}
            style={{ objectPosition: imagePosition }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        {comingSoon ? (
          <div className="absolute inset-0 flex items-center justify-center bg-background/25 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
            <span className="text-eyebrow text-foreground">Coming soon</span>
          </div>
        ) : null}
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-4">
        <div className="text-eyebrow text-foreground">{title}</div>
        {meta ? <div className="text-eyebrow">{meta}</div> : null}
      </div>
    </article>
  );
}
