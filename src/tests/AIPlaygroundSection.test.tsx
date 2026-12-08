import { fireEvent, render, screen, within } from "@testing-library/react";
import AIPlaygroundSection from "../components/AIPlaygroundSection";
import { getDictionary } from "../i18n";

jest.mock("../styles/components/AIPlaygroundSection.module.css", () => ({}));

it("shows and clears the special result", async () => {
  const context = {
    fillRect: jest.fn(),
    clearRect: jest.fn(),
    beginPath: jest.fn(),
    arc: jest.fn(),
    fill: jest.fn(),
    moveTo: jest.fn(),
    lineTo: jest.fn(),
    stroke: jest.fn(),
  };
  jest.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    context as unknown as CanvasRenderingContext2D
  );
  jest.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/png;base64,test");
  HTMLCanvasElement.prototype.setPointerCapture = jest.fn();
  global.fetch = jest.fn(async (url) => ({
    ok: true,
    status: 200,
    json: async () => url === "/api/predict"
      ? { predictions: [{ class: "banana", confidence: 90 }], easter_egg: true }
      : { status: "healthy" },
  })) as jest.Mock;

  render(<AIPlaygroundSection dict={getDictionary("en").playground} />);
  fireEvent.pointerDown(screen.getByRole("img", { name: /drawing area/i }), {
    pointerId: 1,
    clientX: 10,
    clientY: 10,
  });
  fireEvent.click(screen.getByRole("button", { name: /predict draw/i }));
  expect(await screen.findByText("You")).toBeInTheDocument();
  expect(screen.getByText("101%")).toBeInTheDocument();
  expect(screen.queryByText("banana")).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /clear/i }));
  expect(screen.queryByText("You")).not.toBeInTheDocument();
});

it("shows Polish labels and the special result in Polish", async () => {
  const context = {
    fillRect: jest.fn(),
    clearRect: jest.fn(),
    beginPath: jest.fn(),
    arc: jest.fn(),
    fill: jest.fn(),
    moveTo: jest.fn(),
    lineTo: jest.fn(),
    stroke: jest.fn(),
  };
  jest.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    context as unknown as CanvasRenderingContext2D
  );
  jest.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/png;base64,test");
  HTMLCanvasElement.prototype.setPointerCapture = jest.fn();
  global.fetch = jest.fn(async (url) => ({
    ok: true,
    status: 200,
    json: async () => url === "/api/predict"
      ? { predictions: [{ class: "banana", confidence: 90 }], easter_egg: true }
      : { status: "ok", version: "1.0.0" },
  })) as jest.Mock;

  render(<AIPlaygroundSection dict={getDictionary("pl").playground} />);
  expect(await screen.findByText("sprawne")).toBeInTheDocument();
  fireEvent.pointerDown(screen.getByRole("img", { name: /pole do rysowania/i }), {
    pointerId: 1,
    clientX: 10,
    clientY: 10,
  });
  fireEvent.click(screen.getByRole("button", { name: /rozpoznaj rysunek/i }));
  expect(await screen.findByText("Ty")).toBeInTheDocument();
  expect(screen.getByText("101%")).toBeInTheDocument();
});

describe("request log", () => {
  const context = {
    fillRect: jest.fn(),
    clearRect: jest.fn(),
    beginPath: jest.fn(),
    arc: jest.fn(),
    fill: jest.fn(),
    moveTo: jest.fn(),
    lineTo: jest.fn(),
    stroke: jest.fn(),
  };

  beforeEach(() => {
    jest.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
      context as unknown as CanvasRenderingContext2D
    );
    jest.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/png;base64,SECRETIMAGE");
    HTMLCanvasElement.prototype.setPointerCapture = jest.fn();
  });

  it("lists the browser's own requests with method, path, status and time only", async () => {
    global.fetch = jest.fn(async (url) => ({
      ok: true,
      status: 200,
      json: async () => url === "/api/predict"
        ? { predictions: [{ class: "banana", confidence: 90 }], token: "SECRETTOKEN" }
        : { status: "ok", version: "9.9.9" },
    })) as jest.Mock;

    render(<AIPlaygroundSection dict={getDictionary("en").playground} />);
    const log = screen.getByRole("log", { name: "Request log" });
    expect(await within(log).findByText("/api/health")).toBeInTheDocument();

    fireEvent.pointerDown(screen.getByRole("img", { name: /drawing area/i }), {
      pointerId: 1,
      clientX: 10,
      clientY: 10,
    });
    fireEvent.click(screen.getByRole("button", { name: /predict draw/i }));
    expect(await within(log).findByText("/api/predict")).toBeInTheDocument();
    expect(within(log).getByText("POST")).toBeInTheDocument();
    expect(within(log).getAllByText("200").length).toBeGreaterThanOrEqual(2);
    expect(within(log).getAllByText(/^\d+ ms$/).length).toBeGreaterThanOrEqual(2);

    // Nothing from the request or response bodies ends up in the log.
    const text = log.textContent ?? "";
    expect(text).not.toMatch(/SECRET|banana|9\.9\.9|data:image/);
  });

  it("records a failed request as ERR", async () => {
    global.fetch = jest.fn(async () => {
      throw new TypeError("network down");
    }) as jest.Mock;

    render(<AIPlaygroundSection dict={getDictionary("en").playground} />);
    const log = screen.getByRole("log", { name: "Request log" });
    expect(await within(log).findByText("ERR")).toBeInTheDocument();
    expect(log.textContent).not.toMatch(/network down/);
  });

  it("is labelled in Polish too", () => {
    global.fetch = jest.fn(async () => ({
      ok: true,
      status: 200,
      json: async () => ({ status: "ok" }),
    })) as jest.Mock;
    render(<AIPlaygroundSection dict={getDictionary("pl").playground} />);
    expect(screen.getByRole("log", { name: "Dziennik żądań" })).toBeInTheDocument();
  });
});

it("shows when the API is healthy but slow", async () => {
  global.fetch = jest.fn(async () => ({
    ok: true,
    status: 200,
    json: async () => ({ status: "ok", slow: true }),
  })) as jest.Mock;

  const dict = getDictionary("en").playground;
  render(<AIPlaygroundSection dict={dict} />);

  expect(await screen.findByText(dict.health.slow)).toBeInTheDocument();
});
