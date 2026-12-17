import { useState, useRef, useEffect } from 'react';
import { Mail, Copy, Check } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './icons/BrandIcons';
import SpotlightCard from './ui/SpotlightCard';
import SectionHeader from './ui/SectionHeader';

const ICON_CLASS = 'w-6 h-6 text-indigo-600 dark:text-indigo-400';
const BADGE_BASE =
    'w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-mono';
const BADGE_ACCENT =
    'bg-indigo-50/70 dark:bg-indigo-500/10 border border-indigo-200/70 dark:border-indigo-500/20';

const CONTACT_METHODS = [
    {
        title: 'Email',
        description: 'Send me a message',
        value: PROFILE.email,
        link: `mailto:${PROFILE.email}`,
        isEmail: true,
        icon: <Mail className={ICON_CLASS} aria-hidden="true" />,
        badge: (
            <div className={`${BADGE_BASE} ${BADGE_ACCENT}`}>
                <span className="inline-block text-sm animate-email-fly" aria-hidden="true">✉️</span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">Say hello</span>
            </div>
        ),
    },
    {
        title: 'LinkedIn',
        description: "Let's connect professionally",
        value: PROFILE.linkedinDisplay,
        link: PROFILE.linkedinUrl,
        icon: <LinkedInIcon className={ICON_CLASS} />,
        badge: (
            <div className={`${BADGE_BASE} ${BADGE_ACCENT} gap-2`}>
                <span className="inline-block text-base animate-wave" aria-hidden="true">👋</span>
                <span className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-400">Say Hello & Connect</span>
            </div>
        ),
    },
    {
        title: 'GitHub',
        description: 'Check out my code',
        value: PROFILE.githubDisplay,
        link: PROFILE.githubUrl,
        icon: <GitHubIcon className={ICON_CLASS} />,
        badge: (
            <div className="w-full py-1.5 px-2.5 rounded-lg bg-zinc-950 dark:bg-black border border-zinc-800 text-left font-mono text-[11px] text-emerald-400 flex items-center justify-between shadow-inner">
                <div className="flex items-center gap-1.5 overflow-hidden">
                    <span className="text-indigo-400 font-bold">$</span>
                    <span className="text-zinc-200">git commit -m</span>
                    <span className="text-emerald-400 font-bold animate-code-cursor" aria-hidden="true">▋</span>
                </div>
                <span className="text-[9px] text-zinc-400 font-mono">code</span>
            </div>
        ),
    },
];

function ContactCard({ method, copied, onCopy }) {
    const isHttpExternal = method.link.startsWith('http');

    return (
        <SpotlightCard className="group h-full rounded-2xl p-6 hover:shadow-[0_0_30px_-10px_rgba(99,102,241,0.35)] hover:-translate-y-1 focus-within:ring-2 focus-within:ring-indigo-500">
            <div className="flex flex-col items-center text-center space-y-3.5 relative z-10">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/30 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    {method.icon}
                </div>

                <h3 className="text-xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
                    <a
                        href={method.link}
                        target={isHttpExternal ? '_blank' : undefined}
                        rel={isHttpExternal ? 'noopener noreferrer' : undefined}
                        className="focus-visible:outline-none after:content-[''] after:absolute after:inset-0 after:z-10"
                    >
                        {method.title}
                    </a>
                </h3>

                <p className="text-sm text-zinc-600 dark:text-zinc-400">{method.description}</p>

                <p className="text-sm font-mono font-semibold text-indigo-700 dark:text-indigo-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-300 transition-colors">
                    {method.value}
                </p>

                {method.badge}

                {method.isEmail && (
                    <>
                        <button
                            type="button"
                            onClick={onCopy}
                            className="relative z-20 mt-1 px-3 py-1 text-xs font-mono font-medium rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all duration-200 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                            title="Copy email address"
                        >
                            {copied ? (
                                <>
                                    <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Copied!</span>
                                </>
                            ) : (
                                <>
                                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Copy</span>
                                </>
                            )}
                        </button>
                        <span className="sr-only" role="status" aria-live="polite">
                            {copied ? 'Email address copied to clipboard' : ''}
                        </span>
                    </>
                )}
            </div>
        </SpotlightCard>
    );
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-1000px';
    textarea.style.left = '-1000px';
    document.body.appendChild(textarea);
    textarea.select();
    let ok = false;
    try {
        ok = document.execCommand('copy');
    } catch (e) {
        ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
}

function Contact() {
    const [copied, setCopied] = useState(false);
    const copyTimeoutRef = useRef(null);

    useEffect(() => () => {
        if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    }, []);

    const handleCopyEmail = async () => {
        let ok = false;
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(PROFILE.email);
                ok = true;
            }
        } catch (e) {
            ok = false;
        }
        if (!ok) ok = fallbackCopy(PROFILE.email);
        if (!ok) return;

        setCopied(true);
        if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
        copyTimeoutRef.current = setTimeout(() => setCopied(false), 2200);
    };

    return (
        <section id="contact" className="scroll-mt-24 bg-transparent py-14 px-4">
            <div className="max-w-5xl mx-auto">
                <SectionHeader
                    title="Get In Touch"
                    subtitle="I'm always open to new opportunities and conversations. Feel free to reach out through any of the channels below!"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {CONTACT_METHODS.map((method) => (
                        <ContactCard
                            key={method.title}
                            method={method}
                            copied={method.isEmail ? copied : false}
                            onCopy={handleCopyEmail}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Contact;
