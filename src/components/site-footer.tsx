import { profile } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-mist/10 bg-ink text-mist/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © 2026 {profile.name}
        </p>
        <p>Full Stack Developer · Centurion, South Africa</p>
      </div>
    </footer>
  );
}
