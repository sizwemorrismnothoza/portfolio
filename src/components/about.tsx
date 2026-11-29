import { education, profile, skillGroups } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-ink/10 bg-mist">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-28">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">
            About
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-ink sm:text-4xl">
            Full stack, end to end
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/70 sm:text-lg">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold tracking-[0.14em] text-ink/45 uppercase">
                Experience
              </dt>
              <dd className="mt-2 font-display text-3xl text-ink">
                {profile.yearsExperience}
                <span className="text-lg"> yrs</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.14em] text-ink/45 uppercase">
                Based in
              </dt>
              <dd className="mt-2 text-base font-medium text-ink">
                Centurion, Gauteng
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.14em] text-ink/45 uppercase">
                Focus
              </dt>
              <dd className="mt-2 text-base font-medium text-ink">
                Product engineering
              </dd>
            </div>
          </dl>
        </Reveal>

        <div className="space-y-10">
          <Reveal delayMs={80}>
            <h3 className="text-sm font-semibold tracking-[0.16em] text-ink/45 uppercase">
              Education
            </h3>
            <ul className="mt-4 space-y-5">
              {education.map((item) => (
                <li key={item.title} className="border-l-2 border-accent/50 pl-4">
                  <p className="font-medium text-ink">{item.title}</p>
                  <p className="mt-1 text-sm text-ink/60">
                    {item.org} · {item.period}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delayMs={140}>
            <h3 className="text-sm font-semibold tracking-[0.16em] text-ink/45 uppercase">
              Core stack
            </h3>
            <div className="mt-4 space-y-5">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <p className="text-sm font-medium text-ink">{group.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/60">
                    {group.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
