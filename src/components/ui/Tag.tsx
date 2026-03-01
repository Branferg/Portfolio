interface TagProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export function Tag({ label, active = false, onClick }: TagProps) {
  const base =
    "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium transition-all duration-200";

  const style = active
    ? "bg-[var(--accent)] text-white"
    : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]";

  if (onClick) {
    return (
      <button
        onClick={onClick}
        className={`${base} ${style} cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)]`}
      >
        {label}
      </button>
    );
  }

  return <span className={`${base} ${style}`}>{label}</span>;
}
