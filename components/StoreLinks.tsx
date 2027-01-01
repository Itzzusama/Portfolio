type Props = { name: string; play?: string; ios?: string; site?: string };

export function StoreLinks({ name, play, ios, site }: Props) {
  const links = [
    ios && { href: ios, text: "App Store" },
    play && { href: play, text: "Google Play" },
    site && { href: site, text: "Website" },
  ].filter((l) => !!l);
  return (
    <div className="stores">
      {links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" aria-label={`${name} on ${l.text}`}>{l.text}</a>
      ))}
    </div>
  );
}
