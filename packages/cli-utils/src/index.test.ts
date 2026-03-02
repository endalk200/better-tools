import { describe, expect, it } from "bun:test";
import { YOLOCOMMIT_SLOGAN } from "./index";

describe("cli-utils", () => {
  it("exports the yolocommit slogan", () => {
    expect(YOLOCOMMIT_SLOGAN).toContain("commits live forever");
  });
});
