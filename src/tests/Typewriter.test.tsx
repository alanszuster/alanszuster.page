import { act, render, screen } from "@testing-library/react";
import Typewriter from "../components/Typewriter";

const phrases = ["alpha", "beta"];

function setReducedMotion(reduce: boolean) {
  window.matchMedia = jest.fn().mockReturnValue({ matches: reduce }) as never;
}

describe("Typewriter", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("renders the first phrase and a full list for screen readers", () => {
    setReducedMotion(true);
    const { container } = render(<Typewriter phrases={phrases} />);
    const visible = container.querySelector('[aria-hidden="true"]');
    expect(visible).toHaveTextContent("alpha");
    expect(screen.getByText("alpha, beta")).toHaveClass("sr-only");
  });

  it("does not animate when the visitor prefers reduced motion", () => {
    setReducedMotion(true);
    const { container } = render(<Typewriter phrases={phrases} />);
    act(() => {
      jest.advanceTimersByTime(30_000);
    });
    expect(container.querySelector('[aria-hidden="true"]')).toHaveTextContent(
      "alpha"
    );
  });

  it("types the next phrase out after a pause", async () => {
    setReducedMotion(false);
    const { container } = render(<Typewriter phrases={phrases} />);
    const visible = container.querySelector('[aria-hidden="true"]')!;
    expect(visible).toHaveTextContent("alpha");

    // After the hold it deletes letter by letter...
    await act(async () => {
      await jest.advanceTimersByTimeAsync(2600 + 28 * 2);
    });
    expect(visible.textContent!.length).toBeLessThan("alpha".length);

    // ...and then types the next phrase in full.
    await act(async () => {
      await jest.advanceTimersByTimeAsync(28 * 5 + 55 * 5);
    });
    expect(visible).toHaveTextContent("beta");
  });

  it("stops cleanly when it unmounts", async () => {
    setReducedMotion(false);
    const { unmount } = render(<Typewriter phrases={phrases} />);
    unmount();
    await act(async () => {
      await jest.advanceTimersByTimeAsync(60_000);
    });
  });
});
