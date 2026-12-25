const paths = {
  instagram: "M6.5 3h7A3.5 3.5 0 0 1 17 6.5v7a3.5 3.5 0 0 1-3.5 3.5h-7A3.5 3.5 0 0 1 3 13.5v-7A3.5 3.5 0 0 1 6.5 3ZM10 6.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4ZM14 6h.01",
  facebook: "M13.5 3.2h-1.7c-1.8 0-2.9 1.2-2.9 3V17M6.3 9.5h6.4",
  youtube: "M4.5 5c3.5-.6 7.5-.6 11 0 1 .2 1.5.8 1.7 1.8.3 2.1.3 4.3 0 6.4-.2 1-.7 1.6-1.7 1.8-3.5.6-7.5.6-11 0-1-.2-1.5-.8-1.7-1.8-.3-2.1-.3-4.3 0-6.4C3 5.8 3.5 5.2 4.5 5ZM8.5 7.7v4.6l4-2.3-4-2.3Z",
};

export type SocialNetwork = keyof typeof paths;

export function SocialIcon({ network, className = "size-5" }: { network: SocialNetwork; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[network]} />
    </svg>
  );
}
