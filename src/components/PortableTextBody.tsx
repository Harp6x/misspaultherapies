import Image from "next/image";
import { PortableText } from "@portabletext/react";
import type { PortableTextComponents } from "@portabletext/react";
import { urlFor } from "@/sanity/image";

interface SanityInlineImageValue {
  asset?: {
    _ref?: string;
    _id?: string;
    url?: string;
  };
  alt?: string;
  caption?: string;
  hotspot?: unknown;
  crop?: unknown;
}

function getImageDimensions(ref?: string): { width: number; height: number } | null {
  if (!ref) return null;
  const match = ref.match(/-(\d+)x(\d+)-[a-z0-9]+$/i);
  if (!match) return null;
  const width = Number(match[1]);
  const height = Number(match[2]);
  if (!width || !height) return null;
  return { width, height };
}

function resolveImageUrl(value: SanityInlineImageValue): string | null {
  if (value?.asset?._ref || value?.asset?._id) {
    try {
      return urlFor(value).width(1200).fit("max").auto("format").url();
    } catch {
      return value?.asset?.url ?? null;
    }
  }
  return value?.asset?.url ?? null;
}

const components: PortableTextComponents = {
  types: {
    image: ({ value }: { value: SanityInlineImageValue }) => {
      const src = resolveImageUrl(value);
      if (!src) return null;

      const alt = value?.alt?.trim() || value?.caption?.trim() || "Article illustration";
      const ref = value?.asset?._ref ?? value?.asset?._id;
      const dims = getImageDimensions(ref);

      return (
        <figure className="my-8">
          <div className="overflow-hidden rounded-2xl">
            {dims ? (
              <Image
                src={src}
                alt={alt}
                width={dims.width}
                height={dims.height}
                sizes="(max-width: 768px) 100vw, 768px"
                className="h-auto w-full object-contain"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={src} alt={alt} loading="lazy" className="h-auto w-full object-contain" />
            )}
          </div>
          {value?.caption && (
            <figcaption className="text-muted-foreground mt-2 text-center text-sm">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
  block: {
    h2: ({ children }) => (
      <h2 className="font-serif text-2xl font-bold text-brown mt-8 mb-3">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-serif text-lg font-semibold text-brown mt-6 mb-2">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="font-serif text-base font-semibold text-brown mt-5 mb-2">
        {children}
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-sage pl-4 italic text-muted-foreground my-4">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => (
      <p className="text-brown-light leading-relaxed mb-4">{children}</p>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pl-5 space-y-1 mb-4 text-brown-light">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-5 space-y-1 mb-4 text-brown-light">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="text-sm">{children}</li>,
    number: ({ children }) => <li className="text-sm">{children}</li>,
  },
  marks: {
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : undefined;
      const openInNewTab =
        typeof value?.blank === "boolean" ? value.blank : Boolean(href?.startsWith("http"));
      return (
        <a
          href={href}
          className="text-sage underline hover:text-sage-dark transition-colors"
          target={openInNewTab ? "_blank" : undefined}
          rel={openInNewTab ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    },
    strong: ({ children }) => (
      <strong className="font-semibold text-brown">{children}</strong>
    ),
    em: ({ children }) => <em>{children}</em>,
  },
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function PortableTextBody({ value }: { value: any }) {
  if (!value) return null;
  return <PortableText value={value} components={components} />;
}
