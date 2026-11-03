import { useEffect, useState } from 'react';
import { Users } from 'lucide-react';

const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfOBFVAeOR1LOH8W7gii5E0V8fv_myycPkSLizkTrEN5N_wPA/viewform?usp=dialog';

interface MastermindFloatingButtonProps {
  language?: 'en' | 'de';
}

export const MastermindFloatingButton = ({ language = 'en' }: MastermindFloatingButtonProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const buttonText = language === 'de' ? 'Jetzt anmelden' : 'Apply Now';

  return (
    <button
      onClick={() => window.open(GOOGLE_FORM_URL, '_blank')}
      className={`fixed bottom-8 right-8 z-50 transition-all duration-300 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
      aria-label={buttonText}
    >
      <div className="group relative">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center gap-3 pl-6 pr-6 py-4 group-hover:scale-105">
          <Users className="w-6 h-6" />
          <span className="font-semibold text-base whitespace-nowrap">{buttonText}</span>
        </div>
        <div className="absolute inset-0 rounded-full bg-blue-600 animate-ping opacity-20"></div>
      </div>
    </button>
  );
};
