import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AppOverlays } from "@/components/app-overlays";
import { DTCConsole } from "@/components/debug/dtc-console";
import { OverlayProvider } from "@/lib/overlay-context";
import pageMetadataConfig from "@/lib/page-metadata.json";

const AboutPage = lazy(() => import("@/pages/about-page"));
const ContactPage = lazy(() => import("@/pages/contact-page"));
const DatabasePage = lazy(() => import("@/pages/database-page"));
const NotFoundPage = lazy(() => import("@/pages/not-found-page"));
const PartnersPage = lazy(() => import("@/pages/partners-page"));
const WorkPage = lazy(() => import("@/pages/work-page"));
const LandingPage = lazy(() => import("@/pages/home-page"));

const pageMetadata: Record<string, { title: string; description: string }> =
  pageMetadataConfig;

function AppRoutes() {
  const { pathname } = useLocation();

  useEffect(() => {
    const routePath = pathname.replace(/\/+$/, "") || "/";
    const metadata = pageMetadata[routePath] ?? {
      title: "Page Not Found · DTC Youth Policy Lab",
      description: "The requested page could not be found.",
    };

    document.title = metadata.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", metadata.description);

    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <DTCConsole />
      <AppOverlays />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/database" element={<DatabasePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <OverlayProvider>
        <AppRoutes />
      </OverlayProvider>
    </BrowserRouter>
  );
}
