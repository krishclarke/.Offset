import { useState, useEffect, useRef } from 'react';
import { FilmGrain } from './components/FilmGrain';
import { Navbar } from './components/Navbar';
import { HomeSection } from './components/HomeSection';
import { LongFormSection } from './components/LongFormSection';
import { ShortsSection } from './components/ShortsSection';
import { ContactSection } from './components/ContactSection';

export default function App() {
  const [activeSection, setActiveSection] = useState(0);
  const [isSnapping, setIsSnapping] = useState(false);
  const sectionsRef = useRef<HTMLDivElement[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Track which section is in view
  useEffect(() => {
    const handleScroll = () => {
      if (isSnapping) return;

      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      sectionsRef.current.forEach((section, index) => {
        if (!section) return;
        const { offsetTop, offsetHeight } = section;
        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          setActiveSection(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isSnapping]);

  // Smooth snap scrolling
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    let lastScrollTime = 0;

    const handleWheel = (e: WheelEvent) => {
      // Only snap on desktop
      if (window.innerWidth < 768) return;
      
      const now = Date.now();
      const timeSinceLastScroll = now - lastScrollTime;
      
      // If we just snapped, prevent immediate scrolling
      if (isSnapping) {
        e.preventDefault();
        return;
      }

      // Allow natural scrolling, but snap after user stops
      lastScrollTime = now;

      // Clear previous timeout
      clearTimeout(timeout);

      // Set timeout to detect end of scroll - reduced delay for smoother experience
      timeout = setTimeout(() => {
        const scrollPosition = window.scrollY + window.innerHeight / 2;
        let closestSection = 0;
        let closestDistance = Infinity;

        sectionsRef.current.forEach((section, index) => {
          if (!section) return;
          const distance = Math.abs(section.offsetTop - window.scrollY);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestSection = index;
          }
        });

        // Only snap if we're significantly off from the target section
        if (closestDistance > 100) {
          snapToSection(closestSection);
        }
      }, 50); // Reduced from 150 to 50 for faster response
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel);
      }
      clearTimeout(timeout);
    };
  }, [isSnapping]);

  const snapToSection = (index: number) => {
    const section = sectionsRef.current[index];
    if (!section) return;

    setIsSnapping(true);
    setActiveSection(index);

    window.scrollTo({
      top: section.offsetTop,
      behavior: 'smooth',
    });

    // Allow scrolling again after snap completes - reduced time
    setTimeout(() => {
      setIsSnapping(false);
    }, 600); // Reduced from 1000 to 600
  };

  const handleNavigate = (section: number) => {
    snapToSection(section);
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{
        fontFamily: "'Instrument Sans', sans-serif",
        backgroundColor: '#000000',
        minHeight: '100vh',
      }}
    >
      {/* Film Grain */}
      <FilmGrain />

      {/* Navbar */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Sections */}
      <div ref={(el) => el && (sectionsRef.current[0] = el)}>
        <HomeSection />
      </div>
      <div ref={(el) => el && (sectionsRef.current[1] = el)}>
        <LongFormSection />
      </div>
      <div ref={(el) => el && (sectionsRef.current[2] = el)}>
        <ShortsSection />
      </div>
      <div ref={(el) => el && (sectionsRef.current[3] = el)}>
        <ContactSection />
      </div>
    </div>
  );
}
