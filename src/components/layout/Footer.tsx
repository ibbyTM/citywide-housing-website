import { Link } from "react-router-dom";
import {
  FOOTER_COMPANY,
  FOOTER_SERVICES,
  SITE,
} from "@/lib/site";

function ColumnHeading({ children }: { children: string }) {
  return (
    <h4 className="text-[12px] font-semibold uppercase tracking-label text-white/60">
      {children}
    </h4>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1 — brand */}
          <div className="lg:pr-8">
            <div className="flex items-center gap-3">
              <span className="grid h-7 w-7 place-items-center bg-brand-blue">
                <span className="h-3 w-3 bg-white" />
              </span>
              <span className="text-base font-extrabold text-white">
                {SITE.name}
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              {SITE.tagline}
            </p>
            <address className="mt-6 text-sm not-italic leading-relaxed text-white/60">
              {SITE.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>

          {/* Col 2 — company */}
          <div>
            <ColumnHeading>Company</ColumnHeading>
            <ul className="mt-5 space-y-3">
              {FOOTER_COMPANY.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — services */}
          <div>
            <ColumnHeading>Services</ColumnHeading>
            <ul className="mt-5 space-y-3">
              {FOOTER_SERVICES.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — contact */}
          <div>
            <ColumnHeading>Contact</ColumnHeading>
            <ul className="mt-5 space-y-3 text-sm text-white/60">
              <li>
                <span className="block text-white">General</span>
                <a
                  href={`mailto:${SITE.emails.general}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE.emails.general}
                </a>
              </li>
              <li>
                <span className="block text-white">Repairs</span>
                <a
                  href={`mailto:${SITE.emails.repairs}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE.emails.repairs}
                </a>
              </li>
              <li>
                <span className="block text-white">Accounts</span>
                <a
                  href={`mailto:${SITE.emails.accounts}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE.emails.accounts}
                </a>
              </li>
              <li>
                <span className="block text-white">Providers</span>
                <a
                  href={`mailto:${SITE.emails.providers}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE.emails.providers}
                </a>
              </li>
              <li className="pt-2">
                <span className="block text-white">Phone</span>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 sm:mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/60">
            <Link to="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
