import { Link, useNavigate, useRouterState } from '@tanstack/react-router';
import { usePageVisibility } from '../hooks/useQueries';
import { Menu, X } from 'lucide-react';
import { useState, useRef } from 'react';

export default function Header() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { data: visibility } = usePageVisibility();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLogoClick = () => {
    if (clickTimer.current) {
      clearTimeout(clickTimer.current);
      clickTimer.current = null;
      navigate({ to: '/admin1109' });
    } else {
      clickTimer.current = setTimeout(() => {
        clickTimer.current = null;
        navigate({ to: '/' });
      }, 300);
    }
  };

  const navLinks = [
    { path: '/', label: 'Accueil' },
    { path: '/services', label: 'Services' },
    ...(visibility?.realisations ? [{ path: '/realisations', label: 'Nos réalisations' }] : []),
    ...(visibility?.contact ? [{ path: '/contact', label: 'Contact' }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <div
          onClick={handleLogoClick}
          role="button"
          tabIndex={0}
          className="flex cursor-pointer select-none items-center gap-3"
        >
          <video
            src="/assets/BD58F57B-6A33-4412-B4AE-A6D8D85474BA.MP4"
            autoPlay
            loop
            muted
            playsInline
            className="h-16 w-auto pointer-events-none"
          />
          <div className="flex flex-col">
            <div className="text-xl font-bold leading-tight md:text-2xl">
              <span className="text-accent">BIG</span>
              <span className="text-primary">ELEC</span>
            </div>
            <div className="text-xs text-muted-foreground md:text-sm">
              solution électrique
            </div>
          </div>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-base font-medium transition-colors hover:text-primary ${
                currentPath === link.path ? 'text-primary' : 'text-foreground/80'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav className="border-t border-border bg-background md:hidden">
          <div className="container mx-auto flex flex-col gap-4 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-medium transition-colors hover:text-primary ${
                  currentPath === link.path ? 'text-primary' : 'text-foreground/80'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
