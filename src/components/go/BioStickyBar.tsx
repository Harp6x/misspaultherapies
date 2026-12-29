"use client";

import { useEffect, useState } from "react";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { BioTrackedLink } from "./BioTrackedLink";

interface BioStickyBarProps {
  discoveryCallUrl: string;
  whatsappUrl: string;
}

export function BioStickyBar({ discoveryCallUrl, whatsappUrl }: BioStickyBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("go-hero-ctas");
    if (!target) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom < 0);
      },
      { threshold: 0 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`border-border/80 bg-cream/95 fixed right-0 bottom-0 left-0 z-50 border-t px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-4px_18px_rgba(62,39,35,0.08)] backdrop-blur-md transition-transform duration-300 ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <div className="mx-auto flex max-w-[440px] gap-2.5">
        <BioTrackedLink
          href={whatsappUrl}
          label="Sticky WhatsApp"
          group="sticky_cta"
          metaEvent="Contact"
          external
          className="border-sage/30 text-brown flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-full border bg-white px-3 text-sm font-semibold shadow-sm transition-colors hover:bg-cream-dark"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" />
          WhatsApp
        </BioTrackedLink>
        <BioTrackedLink
          href={discoveryCallUrl}
          label="Sticky Free Discovery Call"
          group="sticky_cta"
          metaEvent="Schedule"
          external
          className="from-sage to-sage-dark flex min-h-[46px] flex-[1.35] items-center justify-center gap-1.5 rounded-full bg-gradient-to-r px-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
        >
          <CalendarCheck className="h-4 w-4" />
          Free 15-Min Call
        </BioTrackedLink>
      </div>
    </div>
  );
}
