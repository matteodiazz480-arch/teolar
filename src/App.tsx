import { useEffect, useState } from 'react';
import { CookieBanner } from './components/CookieBanner';
import { Footer } from './components/Footer';
import { LegalDocType, LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Services } from './sections/Services';

const COOKIE_STORAGE_KEY = 'teolar_cookie_consent';

export function App() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!saved) {
        setShowCookieBanner(true);
      }
    } catch {
      setShowCookieBanner(true);
    }
  }, []);

  const handleCookieChoice = (choice: 'all' | 'essential') => {
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, choice);
    } catch {
      // ignore storage restrictions
    }
    setShowCookieBanner(false);
  };

  return (
    <>
      <ScrollProgress />
      <a href="#contenido-principal" className="skip-link">
        Saltar al contenido principal
      </a>
      <Navbar />
      <main id="contenido-principal">
        <Hero />
        <Services />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer
        onOpenLegal={(doc) => setLegalDoc(doc)}
        onResetCookies={() => setShowCookieBanner(true)}
      />
      <CookieBanner
        visible={showCookieBanner}
        onAcceptAll={() => handleCookieChoice('all')}
        onEssentialOnly={() => handleCookieChoice('essential')}
        onOpenCookiePolicy={() => setLegalDoc('cookies')}
      />
      <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
    </>
  );
}

export default App;
