import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

const mockPathname = vi.fn(() => "/");
vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname(),
}));

import sitemap from "@/app/sitemap";
import { SiteChrome } from "@/components/SiteChrome";
import { metadata as goMetadata } from "@/app/go/page";
import fs from "node:fs";
import path from "node:path";

describe("/go mobile conversion landing page", () => {
  it("has indexable metadata with canonical URL https://mspaultherapies.in/go", () => {
    expect(goMetadata.alternates?.canonical).toBe("https://mspaultherapies.in/go");
    const robots = goMetadata.robots as { index?: boolean; follow?: boolean } | undefined;
    expect(robots?.index).not.toBe(false);
  });

  it("is included in sitemap.xml", async () => {
    const entries = await sitemap();
    const goEntry = entries.find((e) => e.url === "https://mspaultherapies.in/go");
    expect(goEntry).toBeDefined();
    expect(goEntry?.priority).toBe(0.8);
  });

  it("hides global chrome on /go and preserves it on standard routes", () => {
    mockPathname.mockReturnValue("/go");
    const goHtml = renderToStaticMarkup(
      <SiteChrome
        banner={<div>BANNER</div>}
        header={<header>HEADER</header>}
        footer={<footer>FOOTER</footer>}
        floating={<div>FLOATING</div>}
      >
        <div>GO_CONTENT</div>
      </SiteChrome>
    );
    expect(goHtml).toContain("GO_CONTENT");
    expect(goHtml).not.toContain("BANNER");
    expect(goHtml).not.toContain("HEADER");
    expect(goHtml).not.toContain("FOOTER");
    expect(goHtml).not.toContain("FLOATING");

    mockPathname.mockReturnValue("/services");
    const normalHtml = renderToStaticMarkup(
      <SiteChrome
        banner={<div>BANNER</div>}
        header={<header>HEADER</header>}
        footer={<footer>FOOTER</footer>}
        floating={<div>FLOATING</div>}
      >
        <div>NORMAL_CONTENT</div>
      </SiteChrome>
    );
    expect(normalHtml).toContain("NORMAL_CONTENT");
    expect(normalHtml).toContain("BANNER");
    expect(normalHtml).toContain("HEADER");
    expect(normalHtml).toContain("FOOTER");
    expect(normalHtml).toContain("FLOATING");
  });

  it("does not display therapy or product fees in /go page implementation", () => {
    const pageSrc = fs.readFileSync(
      path.join(process.cwd(), "src/app/go/page.tsx"),
      "utf8"
    );
    expect(pageSrc).not.toMatch(/₹/);
    expect(pageSrc).not.toContain("service.fee");
    expect(pageSrc).not.toContain("config.fees");
    expect(pageSrc).not.toContain("priceUSD");
    expect(pageSrc).toContain("discoveryCallUrl");
    expect(pageSrc).toContain("wa.me");
  });
});
