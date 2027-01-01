/** Remounts on every page change, so each page opens like a ring. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page">{children}</div>;
}
