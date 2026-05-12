import { renderSuspended } from "@nuxt/test-utils/runtime";
import { screen } from "@testing-library/vue";
import { describe, expect, it } from "vitest";
import Welcome from "../app/components/Welcome.vue";

describe("app", () => {
  it("renders the welcome component", async () => {
    await renderSuspended(Welcome);
    expect(screen.getByText(/Lorem ipsum/)).toBeDefined();
  });
});
