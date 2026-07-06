"use client";

import { useEffect, useState } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { Clock, CalendarDays, ExternalLink, AlertCircle } from "lucide-react";
import { siteConfig } from "@/lib/config";

type BookingType = "short" | "long";

const bookingOptions = [
  {
    id: "short" as const,
    title: "Avis rapide",
    duration: "15 minutes",
    description:
      "Un premier échange pour orienter votre démarche ou répondre à une question précise.",
    icon: Clock,
    calLink: siteConfig.calCom.short,
  },
  {
    id: "long" as const,
    title: "Consultation complète",
    duration: "1 heure",
    description:
      "Analyse approfondie de votre situation et plan d'action détaillé pour vos démarches.",
    icon: CalendarDays,
    calLink: siteConfig.calCom.long,
  },
];

function isCalLinkConfigured(link: string) {
  return link.includes("/");
}

export function Booking() {
  const [selected, setSelected] = useState<BookingType>("short");
  const [embedError, setEmbedError] = useState(false);

  const activeBooking = bookingOptions.find((b) => b.id === selected)!;
  const calConfigured = isCalLinkConfigured(activeBooking.calLink);
  const calUrl = `https://cal.com/${activeBooking.calLink}`;

  useEffect(() => {
    let cancelled = false;

    async function initCal() {
      const cal = await getCalApi();
      if (cancelled) return;

      cal("ui", {
        theme: "light",
        cssVarsPerTheme: {
          light: { "cal-brand": "#1b4d4d" },
          dark: { "cal-brand": "#1b4d4d" },
        },
        layout: "month_view",
      });

      cal("on", {
        action: "linkFailed",
        callback: () => setEmbedError(true),
      });
    }

    initCal();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setEmbedError(false);
  }, [selected]);

  return (
    <section id="rendez-vous" className="section-padding bg-background">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold text-primary sm:text-4xl">
            Prendre rendez-vous
          </h2>
          <p className="mt-4 text-muted text-balance">
            Choisissez le format adapté à votre besoin. Les créneaux affichés
            correspondent aux disponibilités réelles, synchronisées avec mon
            calendrier.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {bookingOptions.map(({ id, title, duration, description, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelected(id)}
              className={`rounded-xl border p-6 text-left transition-all ${
                selected === id
                  ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                  : "border-border bg-surface hover:border-primary/40"
              }`}
              aria-pressed={selected === id}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                    selected === id
                      ? "bg-primary text-white"
                      : "bg-primary/10 text-primary"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-primary">
                    {title}
                  </h3>
                  <p className="text-sm font-medium text-accent">{duration}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted">{description}</p>
            </button>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
          <div className="border-b border-border bg-primary/5 px-6 py-4">
            <p className="text-sm font-medium text-primary">
              {activeBooking.title} — {activeBooking.duration}
            </p>
          </div>

          {!calConfigured || embedError ? (
            <div className="flex min-h-[320px] flex-col items-center justify-center gap-4 px-6 py-12 text-center">
              <AlertCircle
                className="h-10 w-10 text-accent"
                aria-hidden="true"
              />
              <div className="max-w-md">
                <p className="font-medium text-primary">
                  Calendrier temporairement indisponible
                </p>
                <p className="mt-2 text-sm text-muted">
                  {calConfigured
                    ? "Le lien de réservation doit être configuré sur Cal.com. En attendant, contactez-moi par téléphone ou via le formulaire."
                    : "La réservation en ligne sera bientôt disponible. Contactez-moi par téléphone ou via le formulaire ci-dessous."}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={siteConfig.phoneHref} className="btn-primary">
                  {siteConfig.phone}
                </a>
                <a href="#contact" className="btn-secondary">
                  Laisser un message
                </a>
                {calConfigured && (
                  <a
                    href={calUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary gap-2"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Ouvrir Cal.com
                  </a>
                )}
              </div>
            </div>
          ) : (
            <Cal
              key={activeBooking.calLink}
              calLink={activeBooking.calLink}
              style={{ width: "100%", height: "580px", overflow: "auto" }}
              config={{ layout: "month_view" }}
            />
          )}
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          Les disponibilités sont gérées directement depuis Cal.com. Pour une
          demande urgente, utilisez le{" "}
          <a
            href="#contact"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            formulaire de contact
          </a>
          .
        </p>
      </div>
    </section>
  );
}
