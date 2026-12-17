import { PROFILE } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './icons/BrandIcons';

function About() {
    return (
        <section id="about" className="scroll-mt-24 bg-transparent py-14 lg:py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                    {/* Left Content */}
                    <div className="order-2 lg:order-1 text-center lg:text-left space-y-6">
                        <div>
                            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-zinc-950 dark:text-white mb-3 lg:mb-4 leading-tight">
                                Hi, I'm Tom!
                            </h1>
                            <h2 className="text-xl sm:text-2xl xl:text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-4">
                                IT Professional
                            </h2>
                        </div>

                        <p className="text-zinc-600 dark:text-zinc-300 text-base lg:text-lg leading-relaxed max-w-2xl lg:max-w-xl mx-auto lg:mx-0">
                            UNB Computer Science graduate with 24 months of professional experience.
                            I enjoy building full-stack applications, automating infrastructure, and applying machine learning to solve real problems.
                        </p>

                        {/* Social Links */}
                        <div className="flex justify-center lg:justify-start gap-4 flex-wrap pt-2 lg:pt-4">
                            <a
                                href={PROFILE.githubUrl}
                                className="group inline-flex items-center gap-2.5 px-6 lg:px-7 py-3 lg:py-3.5 text-sm lg:text-base font-semibold text-zinc-900 dark:text-white bg-white dark:bg-[#09090b] border border-zinc-300 dark:border-zinc-800 rounded-xl hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-[0_0_25px_-5px_rgba(99,102,241,0.35)] transition-all duration-200 hover:-translate-y-0.5"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <GitHubIcon className="w-5 h-5 lg:w-6 lg:h-6 transition-transform duration-200 group-hover:scale-110" />
                                <span>GitHub</span>
                            </a>
                            <a
                                href={PROFILE.linkedinUrl}
                                className="group inline-flex items-center gap-2.5 px-6 lg:px-7 py-3 lg:py-3.5 text-sm lg:text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-500 border border-indigo-500 rounded-xl shadow-sm hover:shadow-[0_0_25px_-5px_rgba(99,102,241,0.6)] transition-all duration-200 hover:-translate-y-0.5"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <LinkedInIcon className="w-5 h-5 lg:w-6 lg:h-6 transition-transform duration-200 group-hover:scale-110" />
                                <span>LinkedIn</span>
                            </a>
                        </div>
                    </div>

                    {/* Profile Image with transparent background and no square border */}
                    <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
                        <div className="relative bg-transparent">
                            <img
                                src="/tomtait.webp"
                                alt="Tom Tait"
                                width={896}
                                height={895}
                                fetchPriority="high"
                                decoding="async"
                                className="w-48 h-48 lg:w-full lg:h-auto lg:max-w-md object-contain bg-transparent transition-transform duration-300 hover:scale-[1.02]"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
