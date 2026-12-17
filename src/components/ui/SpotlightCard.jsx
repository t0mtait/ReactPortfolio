import { useSpotlight } from '../../hooks/useSpotlight';

function SpotlightCard({ className = '', children, ...rest }) {
  const { cardRef, handleMouseMove } = useSpotlight();
  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card relative bg-white/90 dark:bg-[#09090b]/90 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800/90 hover:border-indigo-500 dark:hover:border-indigo-500/80 transition-all duration-300 shadow-sm ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export default SpotlightCard;
