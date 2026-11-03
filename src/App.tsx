import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import About from "./pages/About";
import Events from "./pages/Events";
import Mastermind from "./pages/Mastermind";
import MastermindDE from "./pages/MastermindDE";
import InnovatorAssessment from "./pages/InnovatorAssessment";
import InnovatorAssessmentDE from "./pages/InnovatorAssessmentDE";
import ResilienceAssessment from "./pages/ResilienceAssessment";
import ResilienceCourse from "./pages/ResilienceCourse";
import AICourse from "./pages/AICourse";
import AICourseDE from "./pages/AICourseDE";
import EthicsCourse from "./pages/EthicsCourse";
import EthicsCourseDE from "./pages/EthicsCourseDE";
import StumblingBlocksCourse from "./pages/StumblingBlocksCourse";
import StumblingBlocksCourseDE from "./pages/StumblingBlocksCourseDE";
import MastermindApply from "./pages/MastermindApply";
import Blog from "./pages/Blog";
import MastermindApplyDE from "./pages/MastermindApplyDE";
import IndexDE from "./pages/IndexDE";
import WsRoot from "./pages/WsRoot";
import AboutDE from "./pages/AboutDE";
import Datenschutz from "./pages/Datenschutz";
import TermsOfService from "./pages/TermsOfService";
import Courses from "./pages/Courses";
import AIPeopleGuide from "./pages/AIPeopleGuide";
import InnovationAuditGuide from "./pages/InnovationAuditGuide";
import BackToTopButton from "./components/BackToTopButton";
import ConsentBanner from "./components/ConsentBanner";
import { startGlobalTracking } from "./lib/track";

const queryClient = new QueryClient();

// Tracks GA4 page views on SPA route changes
const GATracker = () => {
  const location = useLocation();
  useEffect(() => {
    const g = (window as any).gtag;
    if (typeof g === 'function') {
      g('event', 'page_view', {
        page_path: location.pathname + location.search,
        page_title: document.title,
      });
    }
  }, [location]);
  return null;
};

// Tracks Meta Pixel page views on SPA route changes
const MetaPixelTracker = () => {
  const location = useLocation();
  useEffect(() => {
    const fbq = (window as any).fbq;
    if (typeof fbq === 'function') {
      fbq('track', 'PageView');
    }
  }, [location]);
  return null;
};

// Site-wide click and form tracking (see src/lib/track.ts)
const GlobalClickTracker = () => {
  useEffect(() => startGlobalTracking(), []);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <GATracker />
        <MetaPixelTracker />
        <GlobalClickTracker />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/de" element={<IndexDE />} />
          <Route path="/de/about" element={<AboutDE />} />
          <Route path="/events" element={<Events />} />
          <Route path="/mastermind" element={<Mastermind />} />
          <Route path="/mastermind/de" element={<MastermindDE />} />
          <Route path="/mastermind/apply" element={<MastermindApply />} />
          <Route path="/mastermind/apply/de" element={<MastermindApplyDE />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/innovator-assessment" element={<InnovatorAssessment />} />
          <Route path="/innovator-assessment/de" element={<InnovatorAssessmentDE />} />
          <Route path="/resilience-assessment" element={<ResilienceAssessment />} />
          <Route path="/resilience-for-the-future" element={<ResilienceCourse />} />
          <Route path="/resilience-course" element={<Navigate to="/resilience-for-the-future" replace />} />
          <Route path="/ai-course" element={<AICourse />} />
          <Route path="/ai-course/de" element={<AICourseDE />} />
          <Route path="/ethics-course" element={<EthicsCourse />} />
          <Route path="/ethics-course/de" element={<EthicsCourseDE />} />
          <Route path="/creating-innovation-momentum" element={<StumblingBlocksCourse />} />
          <Route path="/creating-innovation-momentum/de" element={<StumblingBlocksCourseDE />} />
          <Route path="/overcoming-innovation" element={<Navigate to="/creating-innovation-momentum" replace />} />
          <Route path="/overcoming-innovation/de" element={<Navigate to="/creating-innovation-momentum/de" replace />} />
          <Route path="/stumbling-blocks" element={<Navigate to="/creating-innovation-momentum" replace />} />
          <Route path="/stumbling-blocks/de" element={<Navigate to="/creating-innovation-momentum/de" replace />} />
          <Route path="/datenschutz" element={<Datenschutz />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/resources/ai-and-people" element={<AIPeopleGuide />} />
          <Route path="/resources/innovation-audit" element={<InnovationAuditGuide />} />
          <Route path="/w" element={<WsRoot />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        {/* Global UI helpers */}
        <BackToTopButton />
        <ConsentBanner />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
