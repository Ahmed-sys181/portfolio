import Link from "next/link";
import site from "../content/site.json";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
        <Link href="/" className="flex items-center gap-2 text-base font-semibold tracking-[0.2em] text-white">
          <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.9)]" />
          {site.brand.name}
        </Link>
        <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.25em] text-slate-300 md:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className="hidden h-10 items-center justify-center rounded-full border border-white/20 bg-white/10 px-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white/15 sm:inline-flex"
          >
            {site.brand.cta}
          </Link>
          <Link
            href="/#contact"
            className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 px-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-100 transition hover:border-white/40 hover:text-white sm:hidden"
          >
            {site.brand.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}
