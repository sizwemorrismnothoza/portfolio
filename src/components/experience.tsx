import { experience } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-ink/10 bg-panel"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">
            Experience
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl tracking-tight text-ink sm:text-4xl">
            Where I&apos;ve built
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/65 sm:text-lg">
            Nearly a decade across product engineering, consulting, and quality
            — from Spring Boot services to Angular and React frontends on AWS.
          </p>
        </Reveal>

        <ol className="mt-14 space-y-0">
          {experience.map((role, index) => (
            <Reveal key={`${role.company}-${role.period}`} delayMs={index * 60}>
              <li className="grid gap-4 border-t border-ink/10 py-8 md:grid-cols-[11rem_1fr] md:gap-10 lg:grid-cols-[13rem_1fr]">
                <div>
                  <p className="text-sm font-medium text-ink/55">{role.period}</p>
                  <p className="mt-1 text-sm text-ink/45">{role.location}</p>
                </div>
                <div>
                  <h3 className="font-display text-2xl tracking-tight text-ink">
                    {role.title}
                  </h3>
                  <p className="mt-1 text-base font-medium text-accent">
                    {role.company}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {role.points.map((point) => (
                      <li
                        key={point}
                        className="text-base leading-relaxed text-ink/70"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
