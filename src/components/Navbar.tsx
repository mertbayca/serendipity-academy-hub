import isaLogo from '../../assets/isalogo.png';
import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import LanguageSwitcher from './LanguageSwitcher';

const Navbar = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(!['/', '/de'].includes(location.pathname));
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isGrowthPathOpen, setIsGrowthPathOpen] = useState(false);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [isInsightsOpen, setIsInsightsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const coursesDropdownRef = useRef<HTMLDivElement>(null);
  const insightsDropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout>();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const isHomeDe = location.pathname === '/de';
  const isGermanContext =
    isHomeDe || location.pathname === '/innovator-assessment/de' || (location.pathname.startsWith('/mastermind') && location.pathname.replace(/\/$/, '').endsWith('/de')) ||
    location.pathname.startsWith('/de/') ||
    location.pathname.startsWith('/ai-course/de') ||
    location.pathname.startsWith('/ethics-course/de') ||
    location.pathname.startsWith('/creating-innovation-momentum/de');

  useEffect(() => {
    // If not on either homepage, always use scrolled (white) navbar for contrast
    if (location.pathname !== '/' && location.pathname !== '/de') {
      setIsScrolled(true);
      return;
    }
    // Otherwise, use scroll logic
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    setIsGrowthPathOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsGrowthPathOpen(false);
    }, 300); // 300ms delay before closing
  };

  const handleCoursesMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    setIsCoursesOpen(true);
  };

  const handleCoursesMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsCoursesOpen(false);
    }, 300);
  };

  const handleInsightsMouseEnter = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setIsInsightsOpen(true);
  };

  const handleInsightsMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsInsightsOpen(false);
    }, 300);
  };

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const growthPath = isHome || isHomeDe ? '#growth-path' : (isGermanContext ? '/de' : '/') + '?scroll=growth-path';

  // Navigate to Why Now section
  const goToWhyNow = () => {
    setIsMenuOpen(false);
    if (isHome || isHomeDe) {
      setTimeout(() => {
        const el = document.getElementById('why-now');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      navigate(isGermanContext ? '/de?scroll=why-now' : '/?scroll=why-now');
    }
  };

  // Navigate to Benefits section
  const goToBenefits = () => {
    setIsMenuOpen(false);
    if (isHome || isHomeDe) {
      setTimeout(() => {
        const el = document.getElementById('what-you-gain');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      navigate(isGermanContext ? '/de?scroll=what-you-gain' : '/?scroll=what-you-gain');
    }
  };

  const goToSection = (id: string) => {
    if (isHome || isHomeDe) {
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else {
      navigate(isGermanContext ? `/de?scroll=${id}` : `/?scroll=${id}`);
    }
    setIsGrowthPathOpen(false);
    setIsMenuOpen(false);
  };

  const growthPathItems: Array<{title: string; href?: string; onClick?: () => void}> = isGermanContext ? [
    { title: "12-monatige Mastermind-Gruppen", href: "/mastermind/de" },
    { title: "Innovations-Lernmodule", onClick: () => goToSection('learning-modules') },
    { title: "Akademie-Events", onClick: () => goToSection('events') },
    { title: "Individuelles 1:1 Coaching", onClick: () => goToSection('coaching') }
  ] : [
    { title: "12-Month Mastermind Groups", href: "/mastermind" },
    { title: "Innovation Learning Modules", onClick: () => goToSection('learning-modules') },
    { title: "Academy Events", onClick: () => goToSection('events') },
    { title: "Custom 1:1 Coaching", onClick: () => goToSection('coaching') }
  ];

  const courseItems = isGermanContext ? [
    { title: "Von KI inspirieren lassen", href: "/ai-course/de" },
    { title: "Ethik als Strategie", href: "/ethics-course/de" },
    { title: "Innovationsmomentum erzeugen", href: "/creating-innovation-momentum/de" },
    { title: "Resilience for the Future (EN)", href: "/resilience-for-the-future" }
  ] : [
    { title: "Be Inspired by AI", href: "/ai-course" },
    { title: "Ethics as Strategy", href: "/ethics-course" },
    { title: "Creating Innovation Momentum", href: "/creating-innovation-momentum" },
    { title: "Resilience for the Future", href: "/resilience-for-the-future" }
  ];

  return (
    <nav onKeyDown={event => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        setIsGrowthPathOpen(false);
        setIsCoursesOpen(false);
        setIsInsightsOpen(false);
      }
    }} className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto flex justify-between items-center gap-2 md:max-lg:px-3 lg:max-xl:px-5">
        <Link className="shrink-0" to={isGermanContext ? "/de" : "/"}>
          <img src={isaLogo} alt="Innovators Serendipity Academy Logo" className="h-10 w-auto md:max-lg:h-6 lg:max-xl:h-8" />
        </Link>
        
        {/* Mobile menu button */}
        <button 
          className="md:hidden text-gray-700"
          aria-label={isGermanContext ? 'Menü' : 'Menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            {isMenuOpen ? 
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path> :
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            }
          </svg>
        </button>
        
        {/* Desktop navigation */}
        <div className="hidden md:flex items-center space-x-2 text-xs lg:space-x-4 lg:text-sm xl:space-x-8 xl:text-base">
          <button onClick={goToWhyNow} className={`transition-colors hover:text-blue ${isScrolled ? 'text-gray-700' : 'text-white'}`}>{isGermanContext ? 'Warum jetzt' : 'Why Now'}</button>
          <button onClick={goToBenefits} className={`transition-colors hover:text-blue ${isScrolled ? 'text-gray-700' : 'text-white'}`}>{isGermanContext ? 'Vorteile' : 'Benefits'}</button>
          
          {/* Growth Path Dropdown */}
          <div 
            ref={dropdownRef}
            className="relative"
            onFocus={handleMouseEnter}
            onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setIsGrowthPathOpen(false); }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div className="flex items-center space-x-1">
              <a 
                href={growthPath}
                className={`transition-colors hover:text-blue ${isScrolled ? 'text-gray-700' : 'text-white'}`}
              >
                {isGermanContext ? 'Wachstumspfad' : 'Growth Path'}
              </a>
              <svg 
                className={`w-4 h-4 transition-transform duration-200 ${isGrowthPathOpen ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                style={{ color: isScrolled ? '#374151' : '#ffffff' }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            
            {/* Dropdown Menu */}
            {isGrowthPathOpen && (
              <div 
                className="absolute top-full left-0 w-64 bg-white rounded-lg shadow-lg py-2 z-50"
                style={{ marginTop: '0.5rem' }}
              >
                {/* Invisible area to make hover more forgiving */}
                <div className="absolute -top-4 left-0 w-full h-4" />
                
                {growthPathItems.map((item, index) => (
                  item.href?.startsWith('/') ? (
                    <Link
                      key={index}
                      to={item.href}
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue transition-colors"
                      onClick={() => setIsGrowthPathOpen(false)}
                    >
                      {item.title}
                    </Link>
                  ) : item.onClick ? (
                    <button
                      key={index}
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue transition-colors"
                      onClick={item.onClick}
                    >
                      {item.title}
                    </button>
                  ) : (
                  <a
                    key={index}
                    href={item.href}
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue transition-colors"
                    onClick={() => setIsGrowthPathOpen(false)}
                  >
                    {item.title}
                  </a>
                  )
                ))}
              </div>
            )}
          </div>

          {/* Courses Dropdown */
          }
          <div 
            ref={coursesDropdownRef}
            className="relative"
            onFocus={handleCoursesMouseEnter}
            onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setIsCoursesOpen(false); }}
            onMouseEnter={handleCoursesMouseEnter}
            onMouseLeave={handleCoursesMouseLeave}
          >
            <div className="flex items-center space-x-1">
              <Link
                to="/courses"
                className={`transition-colors hover:text-blue ${isScrolled ? 'text-gray-700' : 'text-white'}`}
                onClick={() => setIsCoursesOpen(false)}
              >
                {isGermanContext ? 'Kurse' : 'Courses'}
              </Link>
              <svg 
                className={`w-4 h-4 transition-transform duration-200 ${isCoursesOpen ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                style={{ color: isScrolled ? '#374151' : '#ffffff' }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            
            {/* Courses Dropdown Menu */}
            {isCoursesOpen && (
              <div 
                className="absolute top-full left-0 w-64 bg-white rounded-lg shadow-lg py-2 z-50"
                style={{ marginTop: '0.5rem' }}
              >
                {/* Invisible area to make hover more forgiving */}
                <div className="absolute -top-4 left-0 w-full h-4" />
                
                {courseItems.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue transition-colors"
                    onClick={() => setIsCoursesOpen(false)}
                  >
                    {item.title}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Insights Dropdown */}
          <div
            ref={insightsDropdownRef}
            className="relative"
            onFocus={handleInsightsMouseEnter}
            onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setIsInsightsOpen(false); }}
            onMouseEnter={handleInsightsMouseEnter}
            onMouseLeave={handleInsightsMouseLeave}
          >
            <div className="flex items-center space-x-1">
              <button type="button" aria-expanded={isInsightsOpen} onClick={() => setIsInsightsOpen(true)} className={`transition-colors hover:text-blue cursor-pointer ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
                {isGermanContext ? 'Einblicke' : 'Insights'}
              </button>
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${isInsightsOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                style={{ color: isScrolled ? '#374151' : '#ffffff' }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            {isInsightsOpen && (
              <div className="absolute top-full left-0 w-64 bg-white rounded-lg shadow-lg py-2 z-50" style={{ marginTop: '0.5rem' }}>
                <div className="absolute -top-4 left-0 w-full h-4" />
                <Link
                  to={isGermanContext ? "/innovator-assessment/de" : "/innovator-assessment"}
                  className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue transition-colors"
                  onClick={() => setIsInsightsOpen(false)}
                >
                  {isGermanContext ? 'Innovator-Selbsteinschätzung' : 'Innovator Assessment'}
                </Link>
                <Link
                  to="/resilience-assessment"
                  className="block px-4 py-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                  onClick={() => setIsInsightsOpen(false)}
                >
                  {isGermanContext ? 'Resilienz-Assessment' : 'Resilience Assessment'}
                </Link>
                <Link
                  to="/blog"
                  className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue transition-colors"
                  onClick={() => setIsInsightsOpen(false)}
                >
                  The Dispatch
                </Link>
              </div>
            )}
          </div>

          <a href={isGermanContext ? "/de/about" : "/about"} className={`transition-colors hover:text-blue ${isScrolled ? 'text-gray-700' : 'text-white'}`}>{isGermanContext ? 'Wer wir sind' : 'Who We Are'}</a>
          <div className="flex shrink-0 items-center space-x-2 xl:space-x-4">
            <div className="hidden md:block"><LanguageSwitcher /></div>
            <a
              href="https://innovators-serendipity-academy.circle.so/c/welcome/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-blue hover:bg-blue-dark text-white md:max-lg:w-[148px] md:max-lg:whitespace-normal md:max-lg:text-balance md:max-lg:text-xs md:max-lg:leading-tight md:max-lg:px-1 lg:max-xl:px-2">
                {isGermanContext ? 'Jetzt der Community beitreten' : 'Join Our Community Now'}
              </Button>
            </a>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      <div className={`md:hidden ${isMenuOpen ? 'max-h-[calc(100dvh-56px)] overflow-y-auto bg-white' : 'hidden'}`}>
        <div className="container mx-auto py-4 flex flex-col space-y-4">
          <button onClick={goToWhyNow} className={`transition-colors hover:text-blue text-left ${isMenuOpen ? 'text-gray-800' : (isScrolled ? 'text-gray-700' : 'text-white')}`}>{isGermanContext ? 'Warum jetzt' : 'Why Now'}</button>
          <button onClick={goToBenefits} className={`transition-colors hover:text-blue text-left ${isMenuOpen ? 'text-gray-800' : (isScrolled ? 'text-gray-700' : 'text-white')}`}>{isGermanContext ? 'Vorteile' : 'Benefits'}</button>
          
          {/* Mobile Growth Path Items */}
          <div className="pl-4 border-l-2 border-gray-200">
            <a href={growthPath} className={`font-semibold mb-2 block ${isMenuOpen ? 'text-gray-800' : (isScrolled ? 'text-gray-700' : 'text-white')}`}>{isGermanContext ? 'Wachstumspfad' : 'Growth Path'}</a>
            {growthPathItems.map((item, index) => (
              item.href?.startsWith('/') ? (
                <Link
                  key={index}
                  to={item.href}
                  className={`block py-2 transition-colors hover:text-blue ${isMenuOpen ? 'text-gray-800' : (isScrolled ? 'text-gray-700' : 'text-white')}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.title}
                </Link>
              ) : item.onClick ? (
                <button
                  key={index}
                  className={`block w-full text-left py-2 transition-colors hover:text-blue ${isMenuOpen ? 'text-gray-800' : (isScrolled ? 'text-gray-700' : 'text-white')}`}
                  onClick={item.onClick}
                >
                  {item.title}
                </button>
              ) : (
                <a
                  key={index}
                  href={item.href}
                  className={`block py-2 transition-colors hover:text-blue ${isMenuOpen ? 'text-gray-800' : (isScrolled ? 'text-gray-700' : 'text-white')}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.title}
                </a>
              )
            ))}
          </div>

          {/* Mobile Courses Items */}
          <div className="pl-4 border-l-2 border-gray-200">
            <Link
              to="/courses"
              className={`font-semibold mb-2 block transition-colors hover:text-blue ${isMenuOpen ? 'text-gray-800' : (isScrolled ? 'text-gray-700' : 'text-white')}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {isGermanContext ? 'Alle Kurse' : 'Courses Overview'}
            </Link>
            {courseItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className={`block py-2 transition-colors hover:text-blue ${isMenuOpen ? 'text-gray-800' : (isScrolled ? 'text-gray-700' : 'text-white')}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.title}
              </a>
            ))}
          </div>

          {/* Mobile Language Switcher removed (duplicate) */}
          
          {/* Mobile Insights Items */}
          <div className="pl-4 border-l-2 border-gray-200">
            <span className={`font-semibold mb-2 block ${isMenuOpen ? 'text-gray-800' : (isScrolled ? 'text-gray-700' : 'text-white')}`}>
              {isGermanContext ? 'Einblicke' : 'Insights'}
            </span>
            <Link
              to={isGermanContext ? "/innovator-assessment/de" : "/innovator-assessment"}
              className={`block py-2 transition-colors hover:text-blue ${isMenuOpen ? 'text-gray-800' : (isScrolled ? 'text-gray-700' : 'text-white')}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {isGermanContext ? 'Innovator-Selbsteinschätzung' : 'Innovator Assessment'}
            </Link>
            <Link
              to="/resilience-assessment"
              className={`block py-2 transition-colors hover:text-emerald-700 ${isMenuOpen ? 'text-gray-800' : (isScrolled ? 'text-gray-700' : 'text-white')}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {isGermanContext ? 'Resilienz-Assessment' : 'Resilience Assessment'}
            </Link>
            <Link
              to="/blog"
              className={`block py-2 transition-colors hover:text-blue ${isMenuOpen ? 'text-gray-800' : (isScrolled ? 'text-gray-700' : 'text-white')}`}
              onClick={() => setIsMenuOpen(false)}
            >
              The Dispatch
            </Link>
          </div>

          <a href={isGermanContext ? "/de/about" : "/about"} className={`transition-colors hover:text-blue ${isMenuOpen ? 'text-gray-800' : (isScrolled ? 'text-gray-700' : 'text-white')}`}>{isGermanContext ? 'Wer wir sind' : 'Who We Are'}</a>
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <a
              href="https://innovators-serendipity-academy.circle.so/c/welcome/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-blue hover:bg-blue-dark text-white">
                {isGermanContext ? 'Jetzt der Community beitreten' : 'Join Our Community Now'}
              </Button>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
