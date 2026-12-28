'use client';

import Link from 'next/link';
import { Moon, Sun } from 'lucide-react';

export default function SiteHeader({ name }) {
  const toggleTheme = () => {
    const root = document.documentElement;
    const current =
      root.dataset.theme ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Private browsing: the choice just lasts for this page.
    }
  };

  return (
    <header className="site-header">
      <div className="wrap site-header-row">
        <Link href="/" className="site-name">{name}</Link>
        <nav aria-label="Main">
          <Link href="/#projects">Projects</Link>
          <Link href="/#contact">Contact</Link>
          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label="Switch between light and dark">
            <Moon className="icon-moon" size={20} aria-hidden="true" />
            <Sun className="icon-sun" size={20} aria-hidden="true" />
          </button>
        </nav>
      </div>
    </header>
  );
}
