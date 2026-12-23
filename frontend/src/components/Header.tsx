import { Link, useNavigate, useRouterState } from '@tanstack/react-router';
import { usePageVisibility } from '../hooks/useQueries';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { data: isRealisationsVisible } = usePageVisibility();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'Accueil' },
    { path: '/services', label: 'Services' },
    ...(isRealisationsVisible ? [{ path: '/realisations', label: 'Nos réalisations' }] : []),
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        {/* Logo and Text */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/assets/Grok-Video-7081B371-99A0-48D4-9BAD-95B23FF6A7AC.gif"
            alt="BIGELEC Logo"
            className="h-16 w-auto"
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
        </Link>

        {/* Desktop Navigation */}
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

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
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
