import { CourseData } from "./components/booking/CourseData";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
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
import AboutDE from "./pages/AboutDE";
import Datenschutz from "./pages/Datenschutz";
import TermsOfService from "./pages/TermsOfService";
import Courses from "./pages/Courses";
import AIPeopleGuide from "./pages/AIPeopleGuide";
import InnovationAuditGuide from "./pages/InnovationAuditGuide";
import BackToTopButton from "./components/BackToTopButton";
import ConsentBanner from "./components/ConsentBanner";
import { startGlobalTracking } from "./lib/track";

import { redirects } from './seo/routes';
import { updateHead } from './seo/head';

function RouteHead() {
  const { pathname } = useLocation();
  useEffect(() => updateHead(pathname.replace(/\/+$/, '') || '/'), [pathname]);
  return null;
}

function LegacyLink({ to }: { to: string }) {
  const { search, hash } = useLocation();
  return <Navigate to={{ pathname: to, search, hash }} replace />;
}

// Tracks GA4 page views on SPA route changes
const GATracker = () => {
  const location = useLocation();
  useEffect(() => {
    const g = window.gtag;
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
    const fbq = window.fbq;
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

const App = () => {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <RouteHead />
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
          <Route path="/resilience-for-the-future" element={<CourseData><ResilienceCourse /></CourseData>} />
          <Route path="/ai-course" element={<CourseData><AICourse /></CourseData>} />
          <Route path="/ai-course/de" element={<CourseData><AICourseDE /></CourseData>} />
          <Route path="/ethics-course" element={<CourseData><EthicsCourse /></CourseData>} />
          <Route path="/ethics-course/de" element={<CourseData><EthicsCourseDE /></CourseData>} />
          <Route path="/creating-innovation-momentum" element={<CourseData><StumblingBlocksCourse /></CourseData>} />
          <Route path="/creating-innovation-momentum/de" element={<CourseData><StumblingBlocksCourseDE /></CourseData>} />
          <Route path="/datenschutz" element={<Datenschutz />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/courses" element={<CourseData><Courses /></CourseData>} />
          <Route path="/resources/ai-and-people" element={<AIPeopleGuide />} />
          <Route path="/resources/innovation-audit" element={<InnovationAuditGuide />} />
          {Object.entries(redirects).map(([from, to]) => (
            <Route key={from} path={from} element={<LegacyLink to={to} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
        {/* Global UI helpers */}
        <BackToTopButton />
        <ConsentBanner />
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
