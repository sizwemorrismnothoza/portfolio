import { Code2, Mail, Phone, Users } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { profile } from "@/lib/content";
import { cn } from "@/lib/utils";

const links = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phoneTel}`,
    icon: Phone,
  },
  {
    label: "LinkedIn",
    value: "sizwe-mnothoza",
    href: profile.linkedin,
    icon: Users,
  },
  {
    label: "GitHub",
    value: "sizwemorrismnothoza",
    href: profile.github,
    icon: Code2,
  },
] as const;

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-ink/10 bg-ink text-mist"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-28">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.18em] text-accent-soft uppercase">
            Contact
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-5xl">
            Let&apos;s build something solid
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-mist/75 sm:text-lg">
            Open to collaborating on full-stack work across Angular, React,
            Node.js, TypeScript, and Java. Reach out and I&apos;ll get back to
            you.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-8 h-11 rounded-md bg-mist px-5 text-sm font-semibold text-ink hover:bg-white",
            )}
          >
            Email Sizwe
          </a>
        </Reveal>

        <Reveal delayMs={100}>
          <ul className="space-y-0">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <li
                  key={link.label}
                  className="border-t border-mist/15 first:border-t-0"
                >
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http") ? "noreferrer" : undefined
                    }
                    className="group flex items-center gap-4 py-5 transition-colors hover:text-accent-soft"
                  >
                    <span className="flex size-10 items-center justify-center rounded-md bg-mist/10 text-mist/80 transition-colors group-hover:bg-mist/15 group-hover:text-accent-soft">
                      <Icon className="size-4" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold tracking-[0.14em] text-mist/60 uppercase">
                        {link.label}
                      </span>
                      <span className="mt-1 block text-base font-medium">
                        {link.value}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
