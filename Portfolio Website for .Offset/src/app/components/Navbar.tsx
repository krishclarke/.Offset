import { useState, useEffect } from 'react';

interface NavbarProps {
  activeSection: number;
  onNavigate: (section: number) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Home', section: 0 },
    { label: 'Long Form', section: 1 },
    { label: 'Shorts', section: 2 },
    { label: 'Contact', section: 3 },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-3' : 'py-5'
      }`}
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
      }}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => onNavigate(0)}
          className="flex items-center gap-0"
          style={{ fontWeight: 700, fontSize: '17px', lineHeight: '1' }}
        >
          <span style={{ color: '#2979FF', lineHeight: '1' }}>.</span>
          <span className="text-white" style={{ lineHeight: '1' }}>Offset</span>
        </button>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <button
              key={link.section}
              onClick={() => onNavigate(link.section)}
              className="transition-colors duration-300 text-sm"
              style={{
                color: activeSection === link.section ? '#ffffff' : '#666666',
              }}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
