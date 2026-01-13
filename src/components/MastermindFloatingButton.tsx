import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Users } from 'lucide-react';
import { MastermindInterestForm } from './MastermindInterestForm';

interface MastermindFloatingButtonProps {
  language?: 'en' | 'de';
}

export const MastermindFloatingButton = ({ language = 'en' }: MastermindFloatingButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling 300px
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const buttonText = language === 'de' ? 'Jetzt anmelden' : 'Apply Now';

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-50 transition-all duration-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label={buttonText}
      >
        <div className="group relative">
          {/* Main Button */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center gap-3 pl-6 pr-6 py-4 group-hover:scale-105">
            <Users className="w-6 h-6" />
            <span className="font-semibold text-base whitespace-nowrap">{buttonText}</span>
          </div>

          {/* Pulse Animation */}
          <div className="absolute inset-0 rounded-full bg-blue-600 animate-ping opacity-20"></div>
        </div>
      </button>

      {/* Modal Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="sr-only">
              {language === 'de' ? 'Interesse anmelden' : 'Register Your Interest'}
            </DialogTitle>
          </DialogHeader>
          <MastermindInterestForm language={language} />
        </DialogContent>
      </Dialog>
    </>
  );
};
