import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/skills';
import SectionHeader from './ui/SectionHeader';

function SkillBadge({ skill, colorClasses, isDimmed, isHighlighted }) {
    return (
        <span
            className={`px-4 py-2 text-sm font-semibold rounded-lg border transition-all duration-200 cursor-default select-none ${
                isDimmed ? 'opacity-25 scale-95 blur-[0.5px]' : 'opacity-100'
            } ${isHighlighted ? 'scale-105 ring-2 ring-indigo-500/30 dark:ring-white/20' : ''} hover:-translate-y-1 hover:scale-105 ${colorClasses}`}
        >
            {skill}
        </span>
    );
}

function Skills() {
    const [selectedCategory, setSelectedCategory] = useState(null);

    return (
        <section id="skills" className="scroll-mt-24 bg-transparent py-16 px-4">
            <div className="max-w-5xl mx-auto">
                <SectionHeader title="Skills" subtitle="Technologies and tools I work with" />

                {/* Interactive Category Filter / Legend */}
                <div className="flex flex-wrap justify-center gap-3 sm:gap-5 mb-8">
                    {SKILL_CATEGORIES.map((cat) => {
                        const isActive = selectedCategory === cat.id;
                        return (
                            <button
                                key={cat.id}
                                type="button"
                                aria-pressed={isActive}
                                onClick={() => setSelectedCategory(isActive ? null : cat.id)}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                                    isActive
                                        ? 'bg-zinc-200 dark:bg-zinc-800 border-indigo-500 scale-105 shadow-sm'
                                        : 'bg-white/60 dark:bg-zinc-900/60 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                                }`}
                                title={`Click to filter ${cat.label}`}
                            >
                                <span className={`w-2.5 h-2.5 rounded-full ${cat.dot} transition-transform ${isActive ? 'scale-125' : ''}`}></span>
                                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{cat.label}</span>
                            </button>
                        );
                    })}
                    {selectedCategory && (
                        <button
                            type="button"
                            onClick={() => setSelectedCategory(null)}
                            className="text-xs font-semibold px-2.5 py-1.5 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                        >
                            Reset filter ✕
                        </button>
                    )}
                </div>

                {/* Skills Grid */}
                <div className="flex flex-wrap justify-center gap-3">
                    {SKILL_CATEGORIES.map((cat) =>
                        cat.items.map((skill) => (
                            <SkillBadge
                                key={`${cat.id}-${skill}`}
                                skill={skill}
                                colorClasses={cat.color}
                                isDimmed={selectedCategory !== null && selectedCategory !== cat.id}
                                isHighlighted={selectedCategory === cat.id}
                            />
                        ))
                    )}
                </div>
            </div>
        </section>
    );
}

export default Skills;
