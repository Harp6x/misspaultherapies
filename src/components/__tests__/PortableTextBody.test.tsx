import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { PortableTextBody } from "../PortableTextBody";

describe("PortableTextBody", () => {
  it("renders inline Sanity image blocks with caption and dimensions without warnings", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    const html = renderToStaticMarkup(
      <PortableTextBody
        value={[
          {
            _key: "p1",
            _type: "block",
            style: "normal",
            children: [{ _key: "s1", _type: "span", text: "Intro paragraph." }],
            markDefs: [],
          },
          {
            _key: "img1",
            _type: "image",
            asset: {
              _ref: "image-e5e5f3118356f8768d706cb30d7b0a9a38c75af3-735x420-jpg",
              _type: "reference",
            },
            caption: "Online Therapy Mode",
          },
        ]}
      />
    );

    expect(html).toContain("<figure");
    expect(html).toContain("<img");
    expect(html).toContain("cdn.sanity.io");
    expect(html).toContain('width="735"');
    expect(html).toContain('height="420"');
    expect(html).toContain('alt="Online Therapy Mode"');
    expect(html).toContain("<figcaption");
    expect(html).toContain("Online Therapy Mode");
    expect(warnSpy).not.toHaveBeenCalledWith(
      expect.stringContaining('Unknown block type "image"')
    );

    warnSpy.mockRestore();
  });

  it("renders fallback alt text when inline image has no alt or caption", () => {
    const html = renderToStaticMarkup(
      <PortableTextBody
        value={[
          {
            _key: "img2",
            _type: "image",
            asset: {
              _ref: "image-33aa5b7a61dfb70af76656f5601805db09400b40-735x588-webp",
              _type: "reference",
            },
          },
        ]}
      />
    );

    expect(html).toContain('alt="Article illustration"');
    expect(html).toContain('width="735"');
    expect(html).toContain('height="588"');
    expect(html).not.toContain("<figcaption");
  });

  it("safely skips empty image blocks without crashing", () => {
    const html = renderToStaticMarkup(
      <PortableTextBody
        value={[
          {
            _key: "img3",
            _type: "image",
          },
        ]}
      />
    );

    expect(html).not.toContain("<figure");
    expect(html).not.toContain("<img");
  });

  it("renders h4 headings", () => {
    const html = renderToStaticMarkup(
      <PortableTextBody
        value={[
          {
            _key: "h4-1",
            _type: "block",
            style: "h4",
            children: [{ _key: "s1", _type: "span", text: "Sub-topic" }],
            markDefs: [],
          },
        ]}
      />
    );

    expect(html).toContain("<h4");
    expect(html).toContain("Sub-topic");
  });
});
