import { certifications } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function Credentials() {
  return (
    <section className="border-t border-ink/10 bg-panel">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">
            Credentials
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-ink sm:text-4xl">
            Recent certifications
          </h2>
        </Reveal>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {certifications.map((cert, index) => (
            <Reveal key={cert.title} delayMs={index * 80}>
              <li className="border-t border-ink/15 pt-5">
                <p className="font-display text-xl text-ink">{cert.title}</p>
                <p className="mt-2 text-sm text-ink/60">
                  {cert.org} · {cert.period}
                </p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
