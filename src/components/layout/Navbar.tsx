import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS, SITE } from "@/lib/site";
import { Button } from "@/components/ui/Button";

/** Routes whose hero is dark navy — the fixed nav overlays them at the top. */
const DARK_HERO_ROUTES = [
  "/",
  "/property-owners",
  "/investors",
  "/housing-providers",
  "/about",
];

function Logo({ light }: { light: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3">
      <motion.span
        whileHover={{ rotate: 90 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="grid h-7 w-7 place-items-center bg-brand-blue"
      >
        <span className="h-3 w-3 bg-white" />
      </motion.span>
      <span
        className={cn(
          "whitespace-nowrap text-lg font-extrabold tracking-tight transition-colors",
          light ? "text-white" : "text-navy",
        )}
      >
        {SITE.name}
      </span>
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Light theme when transparent nav overlays a dark hero at the top of page.
  const light = !scrolled && DARK_HERO_ROUTES.includes(location.pathname);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 px-2"
    >
      <div
        className={cn(
          "relative mx-auto mt-0 flex items-center justify-between gap-6 px-6 transition-all duration-500 ease-out lg:px-8",
          scrolled
            ? "mt-3 max-w-6xl rounded-2xl border border-slateborder/80 bg-white/85 py-2.5 shadow-lg shadow-navy/5 backdrop-blur-md"
            : "max-w-7xl border border-transparent bg-white/0 py-4",
        )}
      >
        {/* Logo — flex-1 so the link list stays centered between equal side blocks */}
        <div className="flex flex-1 items-center">
          <Logo light={light} />
        </div>

        {/* Centre links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "relative py-2 text-sm font-medium transition-colors",
                    light
                      ? "text-white/70 hover:text-white"
                      : "text-slatenav hover:text-navy",
                    isActive && (light ? "text-white" : "text-navy"),
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-[1px] left-0 h-[2px] w-full bg-brand-blue"
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right buttons */}
        <div className="hidden flex-1 items-center justify-end gap-3 lg:flex">
          <Button
            to="/property-owners"
            variant={light ? "white-outline" : "navy-outline"}
            size="sm"
          >
            Submit Your Property
          </Button>
          <Button to="/contact" variant="blue" size="sm">
            Partner With Us
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className={cn(
            "grid h-10 w-10 place-items-center transition-colors lg:hidden",
            light ? "text-white" : "text-navy",
          )}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile slide-down menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mx-2 mt-2 overflow-hidden rounded-2xl border border-slateborder bg-white shadow-xl shadow-navy/5 lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) =>
                      cn(
                        "block py-3 text-base font-medium text-slatenav transition-colors hover:text-navy",
                        isActive && "text-navy",
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 border-t border-slateborder px-6 py-5">
              <Button to="/property-owners" variant="navy-outline">
                Submit Your Property
              </Button>
              <Button to="/contact" variant="blue">
                Partner With Us
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
