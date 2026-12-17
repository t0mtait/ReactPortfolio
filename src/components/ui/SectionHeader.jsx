function SectionHeader({ title, subtitle, icon, dividerWidth = 'w-24' }) {
  return (
    <div className="text-center mb-12">
      <div className="inline-flex items-center justify-center gap-3 mb-3">
        {icon && (
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center shadow-lg shadow-indigo-500/10 hover:scale-110 transition-transform">
            {icon}
          </div>
        )}
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-indigo-600 dark:text-indigo-400">
          {title}
        </h2>
      </div>
      <div className={`${dividerWidth} h-1 bg-gradient-to-r from-transparent via-indigo-600 dark:via-indigo-400 to-transparent mx-auto mb-4`}></div>
      {subtitle && (
        <p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;
