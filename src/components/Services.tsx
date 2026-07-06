import { CheckCircle2, Star } from "lucide-react";
import { services } from "@/lib/config";

export function Services() {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold text-primary sm:text-4xl">
            Mes services
          </h2>
          <p className="mt-4 text-muted text-balance">
            Un accompagnement personnalisé pour vos démarches, avec
            l&apos;interprétariat comme expertise principale.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className={`relative flex flex-col rounded-2xl border bg-surface p-8 shadow-sm transition-shadow hover:shadow-md ${
                service.featured
                  ? "border-accent ring-2 ring-accent/20 lg:col-span-1 lg:-mt-4 lg:mb-4"
                  : "border-border"
              }`}
            >
              {service.featured && (
                <div className="absolute -top-3 left-6 flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                  <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                  Service phare
                </div>
              )}

              <h3
                className={`font-serif text-xl font-semibold ${
                  service.featured ? "text-primary" : "text-foreground"
                }`}
              >
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {service.description}
              </p>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        service.featured ? "text-accent" : "text-primary"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#rendez-vous"
                className={`mt-8 text-center text-sm font-semibold transition-colors ${
                  service.featured
                    ? "btn-accent"
                    : "btn-secondary"
                }`}
              >
                Prendre rendez-vous
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
