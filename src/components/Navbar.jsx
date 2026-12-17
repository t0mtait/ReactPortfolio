import { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { PROFILE, NAV_LINKS } from '../data/profile';
import { CodeBrandIcon } from './icons/BrandIcons';

const FOCUS_RING = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500';

function ThemeToggleButton({ className = '' }) {
    const { isDarkMode, toggleTheme } = useTheme();
    const Icon = isDarkMode ? Sun : Moon;
    return (
        <button
            type="button"
            onClick={toggleTheme}
            className={`theme-toggle-btn p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-500/60 transition-all duration-200 ${FOCUS_RING} ${className}`}
            aria-label="Toggle theme"
        >
            <Icon
                key={isDarkMode ? 'sun' : 'moon'}
                className={`theme-icon-swap w-5 h-5 ${isDarkMode ? 'text-amber-400' : 'text-indigo-600'}`}
                aria-hidden="true"
            />
        </button>
    );
}

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('about');

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 140;
            const nearBottom =
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50;

            if (nearBottom) {
                setActiveSection(NAV_LINKS[NAV_LINKS.length - 1].id);
                return;
            }

            let currentSection = NAV_LINKS[0].id;
            for (const link of NAV_LINKS) {
                const element = document.getElementById(link.id);
                if (element) {
                    const top = element.getBoundingClientRect().top + window.scrollY;
                    if (top <= scrollPosition) {
                        currentSection = link.id;
                    }
                }
            }
            setActiveSection(currentSection);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!isMenuOpen) return undefined;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setIsMenuOpen(false);
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [isMenuOpen]);

    const handleNavClick = (id) => {
        setActiveSection(id);
        setIsMenuOpen(false);
    };

    const handleBrandClick = (e) => {
        e.preventDefault();
        setActiveSection('about');
        setIsMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (window.history.pushState) {
            window.history.pushState(null, '', window.location.pathname);
        }
    };

    return (
        <nav className="sticky top-0 z-50 bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800/90 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <a
                        href="#about"
                        onClick={handleBrandClick}
                        className="flex items-center space-x-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black rounded-lg"
                        aria-label="Scroll to top"
                    >
                        <div className="flex items-center justify-center w-10 h-10 bg-indigo-50 dark:bg-zinc-950 border border-indigo-300 dark:border-indigo-500/40 rounded-lg group-hover:border-indigo-500 dark:group-hover:border-indigo-400 group-hover:shadow-[0_0_15px_-3px_rgba(99,102,241,0.4)] transition-all duration-300">
                            <CodeBrandIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <span className="text-zinc-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 text-xl font-extrabold tracking-tight transition-colors duration-300">{PROFILE.domain}</span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-2">
                        <ul className="flex items-center space-x-1">
                            {NAV_LINKS.map((link) => {
                                const isActive = activeSection === link.id;
                                return (
                                    <li key={link.id}>
                                        <a
                                            href={link.href}
                                            onClick={() => handleNavClick(link.id)}
                                            aria-current={isActive ? 'page' : undefined}
                                            className={`px-3.5 py-2 rounded-lg transition-all duration-200 font-semibold text-sm ${FOCUS_RING} ${
                                                isActive
                                                    ? 'text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-500/30'
                                                    : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-transparent'
                                            }`}
                                        >
                                            {link.name}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                        <ThemeToggleButton className="ml-2" />
                    </div>

                    {/* Mobile Menu Button & Theme Toggle */}
                    <div className="md:hidden flex items-center space-x-2">
                        <ThemeToggleButton />
                        <button
                            type="button"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className={`p-2 rounded-lg text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all duration-200 ${FOCUS_RING}`}
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-menu"
                            aria-label="Toggle navigation menu"
                        >
                            {isMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                id="mobile-menu"
                aria-hidden={!isMenuOpen}
                className={`md:hidden transition-all duration-300 ease-in-out ${
                    isMenuOpen ? 'visible max-h-96 opacity-100' : 'invisible pointer-events-none max-h-0 opacity-0 overflow-hidden'
                }`}
            >
                <div className="px-3 pt-2 pb-3 space-y-1 bg-white dark:bg-black border-t border-zinc-200 dark:border-zinc-800">
                    {NAV_LINKS.map((link) => {
                        const isActive = activeSection === link.id;
                        return (
                            <a
                                key={link.id}
                                href={link.href}
                                tabIndex={isMenuOpen ? 0 : -1}
                                onClick={() => handleNavClick(link.id)}
                                aria-current={isActive ? 'page' : undefined}
                                className={`block px-4 py-3 rounded-lg transition-all duration-200 font-semibold ${FOCUS_RING} ${
                                    isActive
                                        ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/15'
                                        : 'text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                                }`}
                            >
                                {link.name}
                            </a>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
