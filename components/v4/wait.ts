/* Delays an entrance: <p style={wait(0.3)} className="mo">. Kept apart from motion.tsx so server pages can call it. */
export const wait = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;
