"use client";

import { usePathname } from "next/navigation";

interface SiteChromeProps {
  banner: React.ReactNode;
  header: React.ReactNode;
  footer: React.ReactNode;
  floating: React.ReactNode;
  children: React.ReactNode;
}

const STANDALONE_PATHS = ["/go"];

export function SiteChrome({ banner, header, footer, floating, children }: SiteChromeProps) {
  const pathname = usePathname();
  const isStandalone = STANDALONE_PATHS.some(
    (path) => pathname === path || pathname?.startsWith(`${path}/`)
  );

  if (isStandalone) {
    return <main className="flex-1">{children}</main>;
  }

  return (
    <>
      {banner}
      {header}
      <main className="flex-1 pb-16 md:pb-0">{children}</main>
      {footer}
      {floating}
    </>
  );
}
