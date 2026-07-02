import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PaletteSwitcher } from "@/components/ui/PaletteSwitcher";
import Home from "@/pages/Home";
import PropertyOwners from "@/pages/PropertyOwners";
import Investors from "@/pages/Investors";
import HousingProviders from "@/pages/HousingProviders";
import Contact from "@/pages/Contact";
import FAQ from "@/pages/FAQ";
import About from "@/pages/About";
import Legal from "@/pages/Legal";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/** Page transition wrapper — fade 0 → 1 over 0.3s. */
function Page({ children }: { children: React.ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.main>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Page><Home /></Page>} />
        <Route
          path="/property-owners"
          element={<Page><PropertyOwners /></Page>}
        />
        <Route path="/investors" element={<Page><Investors /></Page>} />
        <Route
          path="/housing-providers"
          element={<Page><HousingProviders /></Page>}
        />
        <Route path="/contact" element={<Page><Contact /></Page>} />
        <Route path="/faq" element={<Page><FAQ /></Page>} />
        <Route path="/about" element={<Page><About /></Page>} />
        <Route
          path="/privacy"
          element={
            <Page>
              <Legal
                title="Privacy Policy"
                intro="How Citywide Housing Group collects, uses and protects your personal data in line with UK GDPR."
              />
            </Page>
          }
        />
        <Route
          path="/terms"
          element={
            <Page>
              <Legal
                title="Terms"
                intro="The terms governing use of the Citywide Housing Group website and our services."
              />
            </Page>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <AnimatedRoutes />
      <Footer />
      <PaletteSwitcher />
    </div>
  );
}
