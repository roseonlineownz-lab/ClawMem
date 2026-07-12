import { afterEach, describe, expect, test } from "bun:test";

import { postIndexEnrich } from "../../src/amem.ts";

const originalFlag = Bun.env.CLAWMEM_ENABLE_AMEM;

afterEach(() => {
  if (originalFlag === undefined) {
    delete Bun.env.CLAWMEM_ENABLE_AMEM;
  } else {
    Bun.env.CLAWMEM_ENABLE_AMEM = originalFlag;
  }
});

describe("A-MEM enrichment safety gate", () => {
  test("does not invoke an LLM when enrichment was not explicitly enabled", async () => {
    delete Bun.env.CLAWMEM_ENABLE_AMEM;
    let invoked = false;
    const llm = {
      complete: async () => {
        invoked = true;
        return "{}";
      },
    };

    await postIndexEnrich({} as never, llm, 1, true);

    expect(invoked).toBe(false);
  });
});
