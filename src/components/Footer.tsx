import { siteConfig, navLinks } from "@/lib/config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-primary text-white">
      <div className="section-container px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-serif text-xl font-semibold">{siteConfig.name}</p>
            <p className="mt-2 text-sm text-white/70">
              Interprète et consultante administrative et juridique
            </p>
          </div>

          <nav aria-label="Liens du pied de page">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-light">
              Navigation
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-light">
              Contact
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-white/70">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          <p>
            © {year} {siteConfig.name}. Tous droits réservés.
          </p>
          <p className="mt-1">
            Ce site ne constitue pas un conseil juridique. Les informations
            présentées sont à titre informatif.
          </p>
        </div>
      </div>
    </footer>
  );
}
