import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { assetPath } from "@/lib/assets";
import { projects } from "@/lib/content";

export function Projects() {
  return (
    <section id="work" className="scroll-mt-24 border-t border-ink/10 bg-mist">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">
            Selected work
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl tracking-tight text-ink sm:text-4xl">
            Products I&apos;ve shipped
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/65 sm:text-lg">
            Selected Angular products spanning service discovery and online
            learning.
          </p>
        </Reveal>

        <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {projects.map((project, index) => (
            <Reveal key={project.name} delayMs={index * 70}>
              <article className="grid gap-8 py-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-center md:gap-12">
                <div className="relative aspect-[16/10] overflow-hidden bg-panel">
                  {project.image != null ? (
                    <Image
                      src={assetPath(project.image)}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-contain p-6 transition-transform duration-500 hover:scale-[1.02]"
                    />
                  ) : null}
                </div>

                <div>
                  <h3 className="font-display text-2xl tracking-tight text-ink sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-ink/70">
                    {project.description}
                  </p>
                  <p className="mt-4 text-sm font-medium tracking-wide text-ink/50">
                    {project.stack.join(" · ")}
                  </p>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
                  >
                    View project
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
