type P = { className?: string };
const line = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const WhatsApp = ({ className = "icon" }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.700-1.700-.800-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.300 0-.400l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 3 3 0 0 0-.9 2.200c0 1.300.9 2.500 1.100 2.700.1.2 1.900 2.900 4.500 4 1.700.7 2.300.8 3.200.6.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.300-.2-.5-.300Z" />
  </svg>
);
export const Home = () => <svg className="icon" viewBox="0 0 24 24" {...line} aria-hidden="true"><path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z" /></svg>;
export const Grid = () => <svg className="icon" viewBox="0 0 24 24" {...line} aria-hidden="true"><rect x="3" y="3" width="8" height="11" rx="2" /><rect x="15" y="3" width="6" height="6" rx="2" /><rect x="3" y="18" width="8" height="3" rx="1.500" /><rect x="15" y="13" width="6" height="8" rx="2" /></svg>;
export const Person = () => <svg className="icon" viewBox="0 0 24 24" {...line} aria-hidden="true"><circle cx="12" cy="8" r="4.500" /><path d="M3.500 21a8.500 8.500 0 0 1 17 0" /></svg>;
export const Chat = () => <svg className="icon" viewBox="0 0 24 24" {...line} aria-hidden="true"><path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" /></svg>;
export const LinkedIn = ({ className = "icon" }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.500 3.200a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600ZM2.600 9.500h3.800V21H2.600ZM9 9.500h3.600v1.600c.6-1 1.900-1.900 3.700-1.900 3.700 0 4.700 2.300 4.700 5.500V21h-3.800v-5.600c0-1.500-.300-2.900-2.100-2.900s-2.300 1.300-2.300 2.900V21H9Z" />
  </svg>
);
