import { japaneseCert } from "@/data/profile";

/** One line about the Japanese certificate, with a link to verify it. */
export function CertNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm leading-relaxed text-muted ${className}`}>
      {japaneseCert.text}{" "}
      <a href={japaneseCert.url} target="_blank" rel="noopener" className="text-accent underline-offset-4 hover:underline">
        View certificate ↗
      </a>
    </p>
  );
}
