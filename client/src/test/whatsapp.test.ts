import { describe, it, expect } from "vitest";
import { whatsappUrl, WA_MESSAGES } from "@/lib/whatsapp";

describe("whatsappUrl", () => {
  it("uses the company number and encodes the default message", () => {
    const url = new URL(whatsappUrl());
    expect(url.origin + url.pathname).toBe("https://wa.me/254104346034");
    expect(url.searchParams.get("text")).toBe(WA_MESSAGES.default);
  });
});
