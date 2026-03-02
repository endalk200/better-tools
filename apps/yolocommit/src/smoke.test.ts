import { describe, expect, it } from "bun:test";
import { YOLOCOMMIT_SLOGAN } from "@better-tool/cli-utils";

describe("yolocommit scaffold", () => {
  it("uses the expected slogan", () => {
    expect(YOLOCOMMIT_SLOGAN).toContain("commits live forever");
  });
});
