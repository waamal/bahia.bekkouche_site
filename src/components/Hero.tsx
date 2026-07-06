import { Languages, CalendarCheck } from "lucide-react";
import { siteConfig } from "@/lib/config";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(196,160,82,0.15)_0%,_transparent_60%)]" />

      <div className="section-padding section-container relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 inline-block rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent-light">
            {siteConfig.name}
          </p>

          <h1 className="font-serif text-4xl font-bold leading-tight text-balance sm:text-5xl lg:text-6xl">
            {siteConfig.title}
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-white/85 text-balance sm:text-xl">
            {siteConfig.subtitle}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#rendez-vous" className="btn-accent w-full sm:w-auto">
              Prendre rendez-vous
            </a>
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center rounded-lg border-2 border-white/30 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-white hover:bg-white/10 sm:w-auto"
            >
              Laisser un message
            </a>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-3xl gap-6 sm:grid-cols-2">
          {[
            {
              icon: Languages,
              title: "Arabe, tous dialectes",
              text: "Interprétation précise lors de vos rendez-vous officiels",
            },
            {
              icon: CalendarCheck,
              title: "Rendez-vous en ligne",
              text: "Réservez un créneau selon vos disponibilités",
            },
          ].map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm"
            >
              <Icon
                className="mx-auto mb-3 h-8 w-8 text-accent-light"
                aria-hidden="true"
              />
              <h2 className="font-serif text-lg font-semibold">{title}</h2>
              <p className="mt-2 text-sm text-white/70">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
