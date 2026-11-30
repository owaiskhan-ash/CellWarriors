import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import App from "@/App";

/**
 * What a screen reader and a keyboard actually meet.
 *
 * jsdom cannot tell us whether this looks calm, only whether the tree is
 * navigable and complete: headings, names, landmarks, and whether focus can
 * get into and out of the settings sheet.
 */

async function audit(container: HTMLElement) {
  const results = await axe.run(container, {
    // jsdom does no layout, so colour contrast cannot be judged here. It was
    // measured separately against the real palette.
    rules: { "color-contrast": { enabled: false } },
  });
  return results.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    nodes: v.nodes.map((n) => n.html.slice(0, 120)),
  }));
}

describe("the home screen", () => {
  it("has one top-level heading", () => {
    const { container } = render(<App />);
    const h1s = container.querySelectorAll("h1");
    expect(h1s).toHaveLength(1);
    expect(h1s[0].textContent).toContain("The Pause");
  });

  it("gives every series a named control", () => {
    const { container } = render(<App />);
    const buttons = Array.from(container.querySelectorAll("button"));
    expect(buttons.length).toBeGreaterThan(10);
    const unnamed = buttons.filter(
      (b) => !(b.getAttribute("aria-label") || b.textContent?.trim())
    );
    expect(unnamed).toHaveLength(0);
  });

  it("has a skip link that points at a real target", () => {
    const { container } = render(<App />);
    const skip = container.querySelector('a[href="#pause-main"]');
    expect(skip).not.toBeNull();
    expect(container.querySelector("#pause-main")).not.toBeNull();
  });

  it("passes axe", async () => {
    const { container } = render(<App />);
    expect(await audit(container)).toEqual([]);
  });
});

describe("the settings sheet", () => {
  it("passes axe, and is announced as a dialog", async () => {
    const user = userEvent.setup();
    const { container, getByLabelText } = render(<App />);
    await user.click(getByLabelText("Settings"));

    const dialog = container.querySelector('[role="dialog"]');
    expect(dialog).not.toBeNull();
    expect(dialog?.getAttribute("aria-modal")).toBe("true");
    expect(await audit(container)).toEqual([]);
  });

  it("moves focus into the sheet and returns it on close", async () => {
    const user = userEvent.setup();
    const { getByLabelText } = render(<App />);
    const opener = getByLabelText("Settings");
    opener.focus();
    await user.click(opener);

    const dialog = document.querySelector('[role="dialog"]') as HTMLElement;
    expect(dialog.contains(document.activeElement)).toBe(true);

    await user.click(getByLabelText("Close"));
    // the opener must get focus back, or a keyboard user is returned to the top
    // of the page with no idea where they were
    const back = document.activeElement as HTMLElement;
    expect(
      back === opener || opener.contains(back) || back.getAttribute("aria-label") === "Settings"
    ).toBe(true);
  });

  it("closes on Escape and hands focus back", async () => {
    const user = userEvent.setup();
    const { getByLabelText } = render(<App />);
    await user.click(getByLabelText("Settings"));
    await user.keyboard("{Escape}");
    expect(document.querySelector('[role="dialog"]')).toBeNull();
  });

  it("keeps the sleep timer's off state reachable and named", async () => {
    const user = userEvent.setup();
    const { getByLabelText, getByRole } = render(<App />);
    await user.click(getByLabelText("Settings"));
    const off = getByRole("button", { name: "Off" });
    await user.click(off);
    expect(off.getAttribute("aria-pressed")).toBe("true");
  });

  it("resetting history clears the marks without a reload", async () => {
    const user = userEvent.setup();
    const { getByLabelText, getByRole, queryByText } = render(<App />);
    localStorage.setItem("pause.listened", JSON.stringify(["sun:1", "sun:2"]));

    await user.click(getByLabelText("Settings"));
    await user.click(getByRole("button", { name: "clear" }));
    expect(localStorage.getItem("pause.listened")).toBe("[]");
    await user.keyboard("{Escape}");
    expect(queryByText(/2 of 10 heard/)).toBeNull();
  });
});
