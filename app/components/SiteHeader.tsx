'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const navigation = [
  { id: 'honors', label: 'Honors' },
  { id: 'work', label: 'Projects' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'experience', label: 'Experience' },
  { id: 'profile', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function SiteHeader({ home = false }: { home?: boolean }) {
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!home) return;
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));
    let frame = 0;

    const updateActive = () => {
      frame = 0;
      if (window.scrollY < 160) {
        setActive('');
        return;
      }
      const readingLine = window.innerHeight * 0.3;
      let current = '';

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= readingLine) current = section.id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = sections.at(-1)?.id ?? current;
      }
      setActive(current);
    };

    const queueUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateActive);
    };

    queueUpdate();
    window.addEventListener('scroll', queueUpdate, { passive: true });
    window.addEventListener('resize', queueUpdate);
    return () => {
      window.removeEventListener('scroll', queueUpdate);
      window.removeEventListener('resize', queueUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [home]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <nav aria-label="Primary navigation">
        <Link className="site-brand" href="/#top" aria-label="Nguyen Gia Bach — home" onClick={() => setMenuOpen(false)}>
          Bach Nguyen
        </Link>
        <div className="site-nav-links">
          {navigation.map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              className={home && active === item.id ? 'active' : ''}
              aria-current={home && active === item.id ? 'true' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <button
          type="button"
          className="mobile-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          )}
        </button>
        <div
          id="mobile-nav-drawer"
          className={menuOpen ? 'mobile-nav-drawer is-open' : 'mobile-nav-drawer'}
          hidden={!menuOpen}
        >
          {navigation.map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              className={home && active === item.id ? 'active' : ''}
              aria-current={home && active === item.id ? 'true' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
