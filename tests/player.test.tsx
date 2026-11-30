import { describe, expect, it } from "vitest";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "@/App";

/**
 * The player's contract with the listener.
 *
 * The audio element is faked, so nothing here proves sound comes out. What it
 * does prove is the bookkeeping: that the screen never claims to be playing
 * when the element has stopped, and that a failed load is reported instead of
 * looking like a dead button.
 *
 * Each test opens the chapter itself rather than sharing a helper. Every test
 * gets a fresh app, and the player keeps module-level state between mounts, so
 * one long test is more honest than several short ones that inherit it.
 */

/** The chapter's element, the one the player stamps with its series. */
/** The element the player stamped with the chapter it holds, not the bed. */
const chapterElement = () => {
  const all =
    (globalThis as unknown as { __audioEls?: Array<EventTarget & { dataset: DOMStringMap }> })
      .__audioEls ?? [];
  return all.find((el) => el.dataset.chapter !== undefined)!;
};

async function openFirstChapter() {
  const user = userEvent.setup();
  render(<App />);
  await user.click(await screen.findByRole("button", { name: "Open The Sun" }));
  // the list entry's accessible name is its own text: number, title, runtime
  await user.click(
    await screen.findByRole("button", { name: /^01A Cloud Begins to Fallvoiced/i })
  );
  await screen.findByRole("heading", { name: /A Cloud Begins to Fall/i });
  return user;
}

describe("the chapter player", () => {
  it("survives a background stop and reports a failed load", async () => {
    const user = await openFirstChapter();

    // 1. playing
    await user.click(screen.getByRole("button", { name: "Play" }));
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument()
    );

    const element = chapterElement();
    expect(element.dataset.chapter).toBe("1");
    expect(element.dataset.series).toBe("sun");

    // 2. the phone reclaims the audio, or a sleep fade ends it: the screen
    //    must stop claiming to play rather than blinking on forever
    await act(async () => {
      element.dispatchEvent(new Event("pause"));
    });
    expect(await screen.findByRole("button", { name: "Play" })).toBeInTheDocument();

    // 3. the next load fails: say so, do not leave an inert button
    await act(async () => {
      element.dispatchEvent(new Event("error"));
    });
    expect(await screen.findByText(/audio did not arrive/i)).toBeInTheDocument();
  });
});
