type P = { className?: string };
const S = ({ className, children, vb = 24, w = 1.4 }: P & { children: React.ReactNode; vb?: number; w?: number }) => (
  <svg viewBox={`0 0 ${vb} ${vb}`} fill="none" stroke="currentColor" strokeWidth={w} className={className} aria-hidden="true">{children}</svg>
);
export const Search = (p: P) => <S {...p}><circle cx="11" cy="11" r="8" /><path d="m17 17 5 5" /></S>;
export const User = (p: P) => <S {...p}><circle cx="12" cy="7" r="4.6" /><path d="M3 22c0-5 3.500-7.500 9-7.500s9 2.500 9 7.500" /></S>;
export const Bag = (p: P) => <S {...p}><path d="M3.500 7.500h17v12a2.500 2.500 0 0 1-2.500 2.500H6a2.500 2.500 0 0 1-2.500-2.500zM8 10V5.500a4 4 0 0 1 8 0V10" /></S>;
export const Menu = (p: P) => <S {...p}><path d="M1 5h22M1 12h22M1 19h22" /></S>;
export const Close = (p: P) => <S {...p}><path d="m4 4 16 16M20 4 4 20" /></S>;
export const Plus = (p: P) => <S {...p}><path d="M12 4v16M4 12h16" /></S>;
export const Right = (p: P) => <S {...p}><path d="M1 12h21M15 5l7 7-7 7" /></S>;
export const Left = (p: P) => <S {...p}><path d="M23 12H2M9 5l-7 7 7 7" /></S>;
export const UpRight = (p: P) => <S {...p} w={1.8}><path d="M4 20 20 4M7 4h13v13" /></S>;
export const DownRight = (p: P) => <S {...p} w={1.8}><path d="m4 4 16 16M20 7v13H7" /></S>;
export const Globe = (p: P) => <S {...p}><ellipse cx="12" cy="12" rx="11" ry="9" /><ellipse cx="12" cy="12" rx="5" ry="9" /><path d="M1 12h22M3 7.500h18M3 16.500h18M12 3v18" /></S>;

export const Cross = ({ className = "" }: P) => (
  <span aria-hidden="true" className={`pointer-events-none absolute block ${className}`}>
    <i className="absolute left-1/2 top-0 h-full w-px bg-bone/50" /><i className="absolute left-0 top-1/2 h-px w-full bg-bone/50" />
  </span>
);
