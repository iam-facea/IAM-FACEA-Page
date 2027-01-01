export function MaterialSymbol({ name, className = '' }: { name: string; className?: string }) {
  return <span aria-hidden="true" data-symbol={name} className={`material-symbols-outlined inline-block h-[1em] w-[1em] shrink-0 overflow-hidden align-middle ${className}`}>{name}</span>
}
