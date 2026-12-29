"use client";

import Link from "next/link";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export type MetaStandardEvent = "Schedule" | "Contact" | "Lead" | "ViewContent";

interface BioTrackedLinkProps {
  href: string;
  label: string;
  group: string;
  external?: boolean;
  metaEvent?: MetaStandardEvent;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}

export function BioTrackedLink({
  href,
  label,
  group,
  external = false,
  metaEvent,
  className,
  ariaLabel,
  children,
}: BioTrackedLinkProps) {
  const handleClick = () => {
    try {
      if (typeof window !== "undefined") {
        window.gtag?.("event", "bio_link_click", {
          link_label: label,
          link_group: group,
          destination: href,
          page_path: "/go",
        });

        window.fbq?.("trackCustom", "BioLinkClick", {
          link_label: label,
          link_group: group,
          destination: href,
        });

        if (metaEvent) {
          window.fbq?.("track", metaEvent, {
            content_name: label,
            content_category: group,
          });
        }
      }
    } catch {
      // Never block navigation if analytics are blocked
    }
  };

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        target={href.startsWith("mailto:") ? undefined : "_blank"}
        rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
        onClick={handleClick}
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={handleClick} aria-label={ariaLabel} className={className}>
      {children}
    </Link>
  );
}
