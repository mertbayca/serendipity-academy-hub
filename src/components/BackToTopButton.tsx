import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

const BackToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    setIsClicked(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setIsClicked(false), 300);
  };

  if (!visible) return null;

  return (
    <div className="back-to-top fixed bottom-8 left-8 z-40 animate-fade-in">
      <Button
        aria-label="Back to top"
        className={`rounded-full shadow-2xl bg-gradient-to-r from-gray-700 to-gray-900 hover:from-gray-800 hover:to-black text-white h-12 w-12 transition-all duration-300 ${
          isClicked ? 'scale-90' : 'hover:scale-110'
        }`}
        onClick={handleClick}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={`h-6 w-6 transition-transform duration-300 ${isClicked ? '-translate-y-1' : ''}`}
        >
          <path fillRule="evenodd" d="M12 4.5a.75.75 0 01.53.22l6.75 6.75a.75.75 0 11-1.06 1.06L12.75 7.06V19.5a.75.75 0 01-1.5 0V7.06L5.78 12.53a.75.75 0 11-1.06-1.06l6.75-6.75a.75.75 0 01.53-.22z" clipRule="evenodd" />
        </svg>
      </Button>
    </div>
  );
};

export default BackToTopButton;

