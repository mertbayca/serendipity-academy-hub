import { useEffect, useState } from 'react';

// Reads the choice stored by the consent loader in index.html.
const granted = () => {
  try {
    return localStorage.getItem('isa-consent') === 'granted';
  } catch {
    return false;
  }
};

export const useConsentGranted = () => {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const update = () => setOk(granted());
    update();
    window.addEventListener('isa-consent-change', update);
    return () => window.removeEventListener('isa-consent-change', update);
  }, []);
  return ok;
};
