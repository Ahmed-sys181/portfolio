import Link from "next/link";
import ContactForm from "../components/ContactForm";
import ImageWithFallback from "../components/ImageWithFallback";
import Reveal from "../components/Reveal";
import MonochromeScene from "../components/MonochromeScene";
import GallerySection from "../components/GallerySection";
import ScrollProgress from "../components/ScrollProgress";
import site from "../content/site.json";

export default function Home() {
  const featuredWork = site.work.photos.slice(0, 4);

  return (
    <main className="relative">
      <ScrollProgress />

      <section
        id="intro"
        data-section="intro"
        className="px-6 pb-12 pt-10 sm:px-10 lg:px-16"
      >
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal className="space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[0.7rem] uppercase tracking-[0.35em] text-white/75">
              {site.brand.location}
              <span className="h-1.5 w-1.5 rounded-full bg-white glow" />
            </div>
            <h1 className="max-w-xl text-5xl font-semibold leading-[0.92] text-white sm:text-6xl lg:text-7xl">
              {site.hero.headline}
            </h1>
            <p className="max-w-lg text-sm leading-7 text-white/70 sm:text-base">
              {site.hero.subheadline}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/#contact"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white bg-white px-6 text-xs font-semibold uppercase tracking-[0.35em] text-black transition hover:bg-black hover:text-white"
              >
                {site.hero.primaryCta}
              </Link>
              <Link
                href="/work"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 text-xs font-semibold uppercase tracking-[0.35em] text-white transition hover:bg-white/10"
              >
                {site.hero.secondaryCta}
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <MonochromeScene
              title={site.work.photos[0].title}
              subtitle="A layered composition with light, depth, and motion."
            />
          </Reveal>
        </div>
      </section>

      <section
        id="work"
        data-section="work"
        className="px-6 py-12 sm:px-10 lg:px-16"
      >
        <div className="mx-auto w-full max-w-6xl space-y-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.35em] text-white/50">
                Selected work
              </div>
              <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
                Sharp, quiet, and cinematic.
              </h2>
            </div>
            <Link
              href="/work"
              className="text-xs font-semibold uppercase tracking-[0.35em] text-white/60 transition hover:text-white"
            >
              Open full grid
            </Link>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredWork.map((photo, index) => (
              <Reveal key={photo.title} delay={index * 0.06}>
                <div className="group rounded-[1.75rem] border border-white/10 bg-white/4 p-3 transition duration-300 hover:-translate-y-1 hover:bg-white/6 hover:transform-[perspective(1000px)_rotateX(4deg)_rotateY(-6deg)]">
                  <ImageWithFallback
                    src={photo.src}
                    alt={photo.title}
                    width={1000}
                    height={1200}
                    className="h-72 w-full rounded-[1.35rem] object-cover grayscale transition duration-500 group-hover:grayscale-0"
                    wrapperClassName="rounded-[1.35rem]"
                  />
                  <div className="mt-4 flex items-center justify-between gap-3 text-xs uppercase tracking-[0.35em] text-white/55">
                    <span>{photo.tag}</span>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="mt-2 text-sm font-semibold text-white">
                    {photo.title}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="services"
        data-section="services"
        className="px-6 py-12 sm:px-10 lg:px-16"
      >
        <div className="mx-auto w-full max-w-6xl space-y-8">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.35em] text-white/50">
              Services
            </div>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
              Three tools. One look.
            </h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {site.services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.06}>
                <div className="rounded-[1.75rem] border border-white/10 bg-white/4 p-5">
                  <div className="text-sm font-semibold text-white">
                    {service.title}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-white/60">
                    {service.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="experience"
        data-section="experience"
        className="px-6 py-12 sm:px-10 lg:px-16"
      >
        <div className="mx-auto w-full max-w-6xl">
          <GallerySection
            eyebrow="Experience"
            title="Built on commercial sets and clean post."
            items={site.experience}
          />
        </div>
      </section>

      <section
        id="clients"
        data-section="clients"
        className="px-6 py-12 sm:px-10 lg:px-16"
      >
        <div className="mx-auto w-full max-w-6xl">
          <GallerySection
            eyebrow="Clients"
            title="For businesses, associations, people, and influencers."
            items={site.clients}
          />
        </div>
      </section>

      <section
        id="contact"
        data-section="contact"
        className="px-6 py-12 pb-24 sm:px-10 lg:px-16"
      >
        <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="rounded-4xl border border-white/10 bg-white/4 p-8">
              <div className="text-xs uppercase tracking-[0.35em] text-white/50">
                Contact
              </div>
              <h2 className="mt-3 text-3xl font-semibold text-white">
                {site.contact.headline}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-7 text-white/60">
                {site.contact.subheadline}
              </p>
              <div className="mt-6 space-y-3 text-sm text-white/70">
                <a
                  href={`mailto:${site.contact.email}`}
                  className="flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3 transition hover:bg-white/5"
                >
                  <span>Email</span>
                  <span className="text-white/45">{site.contact.email}</span>
                </a>
                <a
                  href={`https://wa.me/${site.contact.whatsapp}`}
                  className="flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3 transition hover:bg-white/5"
                >
                  <span>WhatsApp</span>
                  <span className="text-white/45">{site.contact.phone}</span>
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-4xl border border-white/10 bg-white/4 p-8">
              <div className="text-xs uppercase tracking-[0.35em] text-white/50">
                Start a project
              </div>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                Short brief. Clean result.
              </h3>
              <ContactForm services={site.services} cta={site.brand.cta} />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
