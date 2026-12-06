import { useEffect, useState } from 'react';
import decimalLogo from '../assets/decimal-automation-logo.png';

export default function Preloader() {
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setLeaving(true), 850);
    const hideTimer = window.setTimeout(() => setHidden(true), 1250);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div className={`site-preloader${leaving ? ' is-leaving' : ''}`} aria-label="Loading Decimal Automation">
      <div className="preloader-content">
        <img src={decimalLogo} alt="Decimal Automation" />
        <div className="preloader-track"><span /></div>
        <span className="preloader-caption">INTELLIGENT MANUFACTURING</span>
      </div>
    </div>
  );
}
