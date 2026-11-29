import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { assetPath } from "@/lib/assets";
import { profile } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden bg-mist pt-16"
    >
      <div className="absolute inset-0 -z-20 bg-atmosphere" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.28]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(15,45,48,0.14) 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
        aria-hidden
      />

      <div className="grid min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="mx-auto flex w-full max-w-xl flex-col justify-center px-5 py-14 sm:px-8 lg:ml-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:mr-0 lg:max-w-none lg:px-0 lg:pr-10 lg:py-0">
          <div className="hero-copy max-w-xl">
            <h1 className="font-display text-[clamp(2.9rem,9vw,5.75rem)] leading-[0.9] tracking-[-0.045em] text-ink">
              {profile.name}
            </h1>
            <p className="mt-6 text-xl font-medium text-ink sm:text-2xl">
              {profile.role}
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink/70 sm:text-lg">
              {profile.summary}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#work"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 rounded-md bg-ink px-5 text-sm text-mist hover:bg-ink/90",
                )}
              >
                View work
              </a>
              <a
                href="#contact"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 rounded-md border-ink/20 bg-transparent px-5 text-sm text-ink hover:bg-ink/5",
                )}
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>

        <div className="hero-media relative min-h-[52vh] w-full lg:min-h-full">
          <Image
            src={assetPath("/sizwe-profile.jpg")}
            alt={`${profile.name}, full stack developer`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover object-[50%_18%]"
          />
          <div
            className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-mist via-mist/40 to-transparent max-lg:hidden"
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}
