import WorkGallery from "../../components/WorkGallery";
import Reveal from "../../components/Reveal";
import site from "../../content/site.json";

export default function WorkPage() {
  return (
    <main className="px-6 pb-24 pt-16 sm:px-10 lg:px-16">
      <div className="mx-auto w-full max-w-6xl space-y-16">
        <section className="space-y-4">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-white/50">
              Portfolio
            </div>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">
              All work, curated for conversion.
            </h1>
            <p className="max-w-2xl text-base text-slate-300">
              Explore commercial imagery, portraits, and futuristic product visuals.
              Tap any frame to navigate the full series.
            </p>
          </Reveal>
        </section>

        <section>
          <Reveal>
            <WorkGallery photos={site.work.photos} />
          </Reveal>
        </section>

        <section className="space-y-6">
          <Reveal>
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-white/50">
                Video edits
              </div>
              <h2 className="mt-2 text-3xl font-semibold text-white">
                High-energy cuts for modern brands.
              </h2>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {site.work.videos.map((video, index) => (
              <Reveal key={video.title} delay={index * 0.08}>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70">
                    <div className="flex aspect-[16/9] items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_58%),linear-gradient(135deg,_rgba(15,15,15,0.98),_rgba(2,2,2,0.94))]">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white/10 text-2xl text-white shadow-lg shadow-black/40">
                        ▶
                      </div>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/80 to-transparent" />
                  </div>
                  <div className="mt-4">
                    <div className="text-xs uppercase tracking-[0.3em] text-white/50">
                      {video.tag}
                    </div>
                    <div className="mt-2 text-lg font-semibold text-white">
                      {video.title}
                    </div>
                    <div className="mt-2 text-sm text-slate-400">
                      Preview card only. Source media is not bundled in this workspace.
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
