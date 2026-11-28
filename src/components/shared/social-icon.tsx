import type { SocialLink } from "@/types/nav";

type SocialIconProps = {
  icon?: SocialLink["icon"];
};

export function SocialIcon({ icon }: SocialIconProps) {
  if (icon === "github") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
        <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.52 2.87 8.36 6.84 9.72.5.1.68-.22.68-.49v-1.9c-2.78.62-3.37-1.22-3.37-1.22-.45-1.18-1.1-1.49-1.1-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.34 1.12 2.91.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.72 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.94c.85 0 1.7.12 2.5.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.42.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.8-4.57 5.06.36.32.68.95.68 1.91v2.8c0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
      </svg>
    );
  }

  if (icon === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
        <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9.75h4v10.5H3V9.75Zm6.25 0h3.83v1.43h.06c.53-.96 1.84-1.76 3.55-1.76 3.8 0 4.31 2.49 4.31 5.73v5.1h-4v-4.62c0-1.1-.02-2.52-1.62-2.52-1.63 0-1.88 1.2-1.88 2.44v4.7h-4V9.75Z" />
      </svg>
    );
  }

  if (icon === "x") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
        <path d="M14.16 10.16 22.1 1h-1.88l-6.9 7.95L7.82 1H1.47l8.33 12.03L1.47 22.6h1.88l7.29-8.4 5.82 8.4h6.35l-8.65-12.44Zm-2.58 2.97-.85-1.2L4.03 2.4h2.89l5.42 7.7.84 1.2 7.04 10.02h-2.89l-5.75-8.18Z" />
      </svg>
    );
  }

  if (icon === "leetcode") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
        <path d="M13.9 3.15a1.25 1.25 0 0 1 1.77 0l.18.18a1.25 1.25 0 0 1 0 1.77L8.5 12.45l7.35 7.35a1.25 1.25 0 0 1 0 1.77l-.18.18a1.25 1.25 0 0 1-1.77 0l-8.41-8.42a1.25 1.25 0 0 1 0-1.77L13.9 3.15Z" />
        <path d="M9.5 12.9h8.25a1.15 1.15 0 0 0 0-2.3H9.5a1.15 1.15 0 0 0 0 2.3Z" />
      </svg>
    );
  }

  if (icon === "email") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
        <path d="M3 5.75A1.75 1.75 0 0 1 4.75 4h14.5A1.75 1.75 0 0 1 21 5.75v12.5A1.75 1.75 0 0 1 19.25 20H4.75A1.75 1.75 0 0 1 3 18.25V5.75Zm1.9.5 6.35 4.54a.9.9 0 0 0 1.02 0L18.6 6.25H4.9Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
      <path d="M6 3h9l3 3v15H6V3Zm2 2v14h8V7.2L14.2 5H8Zm2 3h4v1.5h-4V8Zm0 3h4v1.5h-4V11Zm0 3h4V15.5h-4V14Z" />
    </svg>
  );
}
