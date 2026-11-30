import { createEvent, fireEvent, render, screen } from "@testing-library/react";

// jsdom does not pass pointer fields on to events, so set them directly.
function move(
  target: Element,
  fields: { pointerType: string; clientX: number; clientY: number }
) {
  const event = createEvent.pointerMove(target);
  Object.entries(fields).forEach(([key, value]) =>
    Object.defineProperty(event, key, { value })
  );
  fireEvent(target, event);
}
import SpotlightList from "../components/SpotlightList";

describe("SpotlightList", () => {
  beforeEach(() => {
    jest
      .spyOn(window, "requestAnimationFrame")
      .mockImplementation((cb: FrameRequestCallback) => {
        cb(0);
        return 1;
      });
  });
  afterEach(() => jest.restoreAllMocks());

  it("hands the mouse position, relative to the item, to the item under it", () => {
    render(
      <SpotlightList>
        <li data-spotlight data-testid="card">
          <span>text</span>
        </li>
      </SpotlightList>
    );
    const card = screen.getByTestId("card");
    card.getBoundingClientRect = () =>
      ({ left: 100, top: 40, width: 200, height: 100 }) as DOMRect;

    move(screen.getByText("text"), {
      pointerType: "mouse",
      clientX: 130,
      clientY: 90,
    });
    expect(card.style.getPropertyValue("--mx")).toBe("30px");
    expect(card.style.getPropertyValue("--my")).toBe("50px");
  });

  it("ignores touch and pen input", () => {
    render(
      <SpotlightList>
        <li data-spotlight data-testid="card">
          <span>text</span>
        </li>
      </SpotlightList>
    );
    move(screen.getByText("text"), {
      pointerType: "touch",
      clientX: 5,
      clientY: 5,
    });
    expect(screen.getByTestId("card").style.getPropertyValue("--mx")).toBe("");
  });
});
