import { PROFILE } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './icons/BrandIcons';

const SOCIAL_LINKS = [
    { name: 'GitHub', url: PROFILE.githubUrl, Icon: GitHubIcon },
    { name: 'LinkedIn', url: PROFILE.linkedinUrl, Icon: LinkedInIcon },
];

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative z-10 bg-white dark:bg-black border-t border-zinc-200 dark:border-zinc-800/90 py-8 px-4 transition-colors duration-300">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    {/* Copyright */}
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        © {currentYear} {PROFILE.name}. All rights reserved.
                    </p>

                    {/* Social Links */}
                    <div className="flex items-center gap-6">
                        {SOCIAL_LINKS.map(({ name, url, Icon }) => (
                            <a
                                key={name}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-zinc-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                                aria-label={name}
                            >
                                <Icon className="w-5 h-5" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
