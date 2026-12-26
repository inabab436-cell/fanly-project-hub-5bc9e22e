import { describe, expect, it } from "vitest";
import { isPreviewHost } from "@/lib/preview-host";

const ID = "f1ac904d-d9f5-4e77-8629-55935b1e25dc";

describe("the trial chat shows only in the owner's preview", () => {
  it("recognises preview addresses", () => {
    expect(isPreviewHost(`id-preview--${ID}.lovable.app`)).toBe(true);
    expect(isPreviewHost(`id-preview-6--${ID}.lovable.app`)).toBe(true);
    expect(isPreviewHost("preview--fanly.lovable.app")).toBe(true);
    expect(isPreviewHost(`${ID}.lovableproject.com`)).toBe(true);
    expect(isPreviewHost("localhost")).toBe(true);
  });

  it("treats the published site and other addresses as public", () => {
    expect(isPreviewHost("fanly.lovable.app")).toBe(false);
    expect(isPreviewHost(`project--${ID}.lovable.app`)).toBe(false);
    expect(isPreviewHost("fanly.com")).toBe(false);
    expect(isPreviewHost("id-preview--x.evil.com")).toBe(false);
  });
});
