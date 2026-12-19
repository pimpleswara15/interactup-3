import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './services/themeStore';
import { SoundProvider } from './services/soundStore';
import { AuthProvider } from './services/authContext';
import { YouthverseProvider } from './services/platformStore';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { JoinModal } from './components/layout/JoinModal';
import { MobileBottomNav, PLATFORM_ROUTES } from './components/layout/MobileBottomNav';
import { CursorSpotlight } from './components/ui/CursorSpotlight';
const AuthPage = lazy(() =>
  import('./pages/AuthPage').then((m) => ({ default: m.AuthPage }))
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);
const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage }))
);
const WorldDetailPage = lazy(() =>
  import('./pages/WorldDetailPage').then((m) => ({ default: m.WorldDetailPage }))
);

// Route-level code splitting for fast initial bundle loading
const CareerGraphPage = lazy(() =>
  import('./pages/CareerGraphPage').then((m) => ({ default: m.CareerGraphPage }))
);
const SkillGapFinderPage = lazy(() =>
  import('./pages/SkillGapFinderPage').then((m) => ({ default: m.SkillGapFinderPage }))
);
const DashboardPage = lazy(() =>
  import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage }))
);
const MatchmakerPage = lazy(() =>
  import('./pages/MatchmakerPage').then((m) => ({ default: m.MatchmakerPage }))
);
const ImpactPassportPage = lazy(() =>
  import('./pages/ImpactPassportPage').then((m) => ({ default: m.ImpactPassportPage }))
);
const ChallengeArenaPage = lazy(() =>
  import('./pages/ChallengeArenaPage').then((m) => ({ default: m.ChallengeArenaPage }))
);
const DimensionPage = lazy(() =>
  import('./pages/DimensionPage').then((m) => ({ default: m.DimensionPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const InitiativesPage = lazy(() =>
  import('./pages/InitiativesPage').then((m) => ({ default: m.InitiativesPage }))
);
const ImpactPage = lazy(() =>
  import('./pages/ImpactPage').then((m) => ({ default: m.ImpactPage }))
);
const CampusClubsPage = lazy(() =>
  import('./pages/CampusClubsPage').then((m) => ({ default: m.CampusClubsPage }))
);
const PartnershipsPage = lazy(() =>
  import('./pages/PartnershipsPage').then((m) => ({ default: m.PartnershipsPage }))
);
const PlatformPage = lazy(() =>
  import('./pages/PlatformPage').then((m) => ({ default: m.PlatformPage }))
);
const CommunitiesPage = lazy(() =>
  import('./pages/CommunitiesPage').then((m) => ({ default: m.CommunitiesPage }))
);
const CampusNetworkPage = lazy(() =>
  import('./pages/CampusNetworkPage').then((m) => ({ default: m.CampusNetworkPage }))
);
const LiveProjectsPage = lazy(() =>
  import('./pages/LiveProjectsPage').then((m) => ({ default: m.LiveProjectsPage }))
);
const EventsPage = lazy(() =>
  import('./pages/EventsPage').then((m) => ({ default: m.EventsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

const PageLoadingFallback: React.FC = () => (
  <div className="flex min-h-[60vh] items-center justify-center pt-24">
    <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-ink-muted">
      Loading…
    </p>
  </div>
);

/** Reserves space for the fixed mobile app toolbar on platform routes. */
const MainRegion: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const hasBottomNav = PLATFORM_ROUTES.some((route) => pathname.startsWith(route));

  return (
    <div
      id="main-region"
      className={hasBottomNav ? 'pb-[calc(76px+env(safe-area-inset-bottom))] md:pb-0' : undefined}
    >
      {children}
    </div>
  );
};

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
};

export const App: React.FC = () => {
  const [joinOpen, setJoinOpen] = useState(false);

  return (
    <ThemeProvider>
      <SoundProvider>
        <AuthProvider>
          <YouthverseProvider>
          <BrowserRouter>
            <ScrollManager />
            <div className="noise-overlay surface-page relative min-h-screen transition-colors duration-300">
              <a
                href="#main-region"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#142D3B] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#F3F0E8]"
              >
                Skip to main content
              </a>
              <CursorSpotlight />
              <Navbar onOpenJoin={() => setJoinOpen(true)} />
              <MainRegion>
                <Suspense fallback={<PageLoadingFallback />}>
                  <Routes>
                    <Route path="/" element={<HomePage onOpenJoin={() => setJoinOpen(true)} />} />
                    <Route path="/worlds/:slug" element={<WorldDetailPage />} />
                    <Route path="/career-graph" element={<CareerGraphPage />} />
                    <Route path="/skill-gap" element={<SkillGapFinderPage />} />
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/matchmaker" element={<MatchmakerPage />} />
                    <Route path="/passport" element={<ImpactPassportPage />} />
                    <Route path="/arena" element={<ChallengeArenaPage />} />
                    <Route path="/dimension/:slug" element={<DimensionPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/initiatives" element={<InitiativesPage />} />
                    <Route path="/impact" element={<ImpactPage />} />
                    <Route path="/campus-clubs" element={<CampusClubsPage />} />
                    <Route path="/partnerships" element={<PartnershipsPage />} />
                    <Route path="/partners" element={<PartnershipsPage />} />
                    <Route path="/platform" element={<PlatformPage />} />
                    <Route path="/communities" element={<CommunitiesPage />} />
                    <Route path="/campus-network" element={<CampusNetworkPage />} />
                    <Route path="/live-projects" element={<LiveProjectsPage />} />
                    <Route path="/events" element={<EventsPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/auth" element={<AuthPage />} />
                    <Route
                      path="/admin"
                      element={
                        <ProtectedRoute allowedRoles={['admin']}>
                          <AdminPage />
                        </ProtectedRoute>
                      }
                    />
                    <Route path="*" element={<HomePage onOpenJoin={() => setJoinOpen(true)} />} />
                  </Routes>
                </Suspense>
              </MainRegion>
              <Footer />
              <MobileBottomNav />
              <JoinModal isOpen={joinOpen} onClose={() => setJoinOpen(false)} />
            </div>
          </BrowserRouter>
        </YouthverseProvider>
      </AuthProvider>
    </SoundProvider>
    </ThemeProvider>
  );
};

export default App;
