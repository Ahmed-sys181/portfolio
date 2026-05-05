import Link from "next/link";
import site from "../content/site.json";

export default function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-slate-300 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-slate-300">
              {site.brand.name}
            </div>
            <p className="mt-2 max-w-xl text-sm text-slate-400">
              {site.brand.tagline}
            </p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex h-11 items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white/15"
          >
            {site.brand.cta}
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <span>{site.brand.location}</span>
          <span>Photography + Video Editing</span>
          <span>© {new Date().getFullYear()} {site.brand.name}</span>
        </div>
      </div>
    </footer>
  );
}
