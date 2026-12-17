import { Database, BarChart3, Package, ShieldCheck, ExternalLink, Lock } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { GitHubIcon } from './icons/BrandIcons';
import SpotlightCard from './ui/SpotlightCard';
import SectionHeader from './ui/SectionHeader';

const ICONS = {
    database: Database,
    chart: BarChart3,
    package: Package,
    shield: ShieldCheck,
};

function ProjectCard({ project }) {
    const Icon = ICONS[project.iconKey];

    return (
        <div className="group h-full">
            <SpotlightCard className="h-full flex flex-col rounded-2xl overflow-hidden hover:shadow-[0_0_35px_-8px_rgba(99,102,241,0.35)] hover:-translate-y-1">
                {/* Crisp Top Gradient Accent Line */}
                <div className={`h-1 w-full bg-gradient-to-r ${project.accentBar}`} />

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6 relative z-10">
                    <div className="space-y-5">
                        {/* Header: Icon + Category + Title + Index */}
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex items-center gap-3.5">
                                <div className={`flex items-center justify-center w-11 h-11 rounded-xl border flex-shrink-0 ${project.badgeStyle} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-1`}>
                                    {Icon && <Icon className="w-5 h-5" aria-hidden="true" />}
                                </div>
                                <div>
                                    <span className="block text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold mb-0.5">
                                        {project.category}
                                    </span>
                                    <h3 className="text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
                                        {project.title}
                                    </h3>
                                </div>
                            </div>
                            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 select-none">
                                {project.id}
                            </span>
                        </div>

                        {/* Description */}
                        <p className="text-zinc-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed">
                            {project.description}
                        </p>

                        {/* Recessed Spec / Highlights Panel */}
                        <div className="bg-zinc-50/80 dark:bg-black/60 border border-zinc-200/80 dark:border-zinc-800/90 rounded-xl p-4 transition-colors group-hover:border-zinc-300 dark:group-hover:border-zinc-700">
                            <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 font-semibold mb-2.5 flex items-center justify-between">
                                <span>Key Highlights</span>
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/60" />
                            </div>
                            <ul className="space-y-2 text-zinc-700 dark:text-zinc-200 text-sm">
                                {project.highlights.map((highlight) => (
                                    <li key={highlight} className="flex items-start gap-2.5">
                                        <span className="text-indigo-600 dark:text-indigo-400 font-mono text-xs mt-1 flex-shrink-0" aria-hidden="true">▸</span>
                                        <span className="leading-relaxed">{highlight}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Footer: Tech Stack + Action Links */}
                    <div className="space-y-4 pt-2 border-t border-zinc-100 dark:border-zinc-900">
                        <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                                <span
                                    key={tech}
                                    className="px-3 py-1 text-xs font-semibold bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 rounded-md hover:border-indigo-500/40 transition-colors"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            {project.githubUrl && (
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-zinc-900 dark:text-white bg-zinc-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-lg hover:bg-indigo-600 hover:text-white hover:border-indigo-600 dark:hover:bg-indigo-500 dark:hover:border-indigo-500 transition-all duration-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                                >
                                    <GitHubIcon className="w-4 h-4" />
                                    <span>View on GitHub</span>
                                </a>
                            )}
                            {project.visitUrl && (
                                <a
                                    href={project.visitUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/btn inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 border border-indigo-500 rounded-lg shadow-sm hover:shadow-[0_0_22px_-3px_rgba(99,102,241,0.65)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black"
                                >
                                    <span>Visit Site</span>
                                    <ExternalLink className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden="true" />
                                </a>
                            )}
                            {project.isPrivateRepo && !project.githubUrl && (
                                <span
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400 bg-zinc-100/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 rounded-lg select-none"
                                    title="Source repository is private"
                                >
                                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Private Repo</span>
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </SpotlightCard>
        </div>
    );
}

function Projects() {
    return (
        <section className="scroll-mt-24 bg-transparent py-14 px-4" id="projects">
            <div className="max-w-6xl mx-auto">
                <SectionHeader
                    title="Projects"
                    subtitle="A showcase of my development work and technical projects"
                />

                <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
                    {PROJECTS.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
