import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import { InkProvider } from "@/lib/ink";
import { useLenis } from "@/lib/useLenis";
import { scrollToTarget } from "@/lib/scroll";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { Home } from "@/pages/Home";
import { WorkDetail } from "@/pages/WorkDetail";
import { NoteDetail } from "@/pages/NoteDetail";
import { About } from "@/pages/About";
import { Play } from "@/pages/Play";
import { NotFound } from "@/pages/NotFound";

export default function App() {
  useLenis();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) return;
    const t = window.setTimeout(() => {
      scrollToTarget(0, { immediate: true });
    }, 0);
    return () => window.clearTimeout(t);
  }, [location.pathname, location.hash]);

  return (
    <InkProvider>
      <Cursor />
      <ScrollProgress />
      <Nav />
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <Home />
              </PageTransition>
            }
          />
          <Route
            path="/work/:slug"
            element={
              <PageTransition>
                <WorkDetail />
              </PageTransition>
            }
          />
          <Route
            path="/notes/:slug"
            element={
              <PageTransition>
                <NoteDetail />
              </PageTransition>
            }
          />
          <Route
            path="/about"
            element={
              <PageTransition>
                <About />
              </PageTransition>
            }
          />
          <Route
            path="/play"
            element={
              <PageTransition>
                <Play />
              </PageTransition>
            }
          />
          <Route
            path="*"
            element={
              <PageTransition>
                <NotFound />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
      <Footer />
    </InkProvider>
  );
}
