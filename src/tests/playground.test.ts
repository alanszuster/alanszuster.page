/**
 * @jest-environment node
 */
import {
  appendLog,
  describeError,
  displayPredictions,
  formatClock,
  LOG_LINES,
  redrawStrokes,
  statusTone,
  type LogEntry,
} from "../utils/playground";
import { getDictionary } from "../i18n";

describe("displayPredictions", () => {
  it("only replaces normal predictions when the detector signals a match", () => {
    const predictions = [{ class: "banana", confidence: 90 }];
    expect(displayPredictions({ predictions })).toEqual(predictions);
    expect(displayPredictions({ predictions, easter_egg: false })).toEqual(predictions);
    expect(displayPredictions({ predictions, easter_egg: true })).toEqual([
      { class: "You", confidence: 101 },
    ]);
  });
});

describe("describeError", () => {
  it("explains a rate limit and a failed browser check in plain words", () => {
    expect(describeError(429, "Too Many Requests")).toMatch(/give it a minute/i);
    expect(describeError(403, "Request blocked")).toMatch(/reload the page/i);
    expect(describeError(504)).toMatch(/too long/i);
  });

  it("uses the Polish messages and never shows the API's English text", () => {
    const { errors } = getDictionary("pl").playground;
    expect(describeError(429, "Too Many Requests", errors)).toMatch(/poczekaj minutę/i);
    expect(describeError(400, "Invalid image data", errors)).toMatch(/rysunku/i);
    expect(describeError(500, "Internal server error", errors)).toBe("Wystąpił błąd");
  });

  it("keeps the API's own message for other errors, with a fallback", () => {
    expect(describeError(400, "Invalid image data")).toBe("Invalid image data");
    expect(describeError(500, null)).toBe("An error occurred");
    expect(describeError(500)).toBe("An error occurred");
  });
});

function fakeContext() {
  const calls: string[] = [];
  const ctx = {
    canvas: { width: 600, height: 600 },
    clearRect: (...a: number[]) => calls.push(`clear ${a.join(",")}`),
    beginPath: () => calls.push("begin"),
    moveTo: (x: number, y: number) => calls.push(`move ${x},${y}`),
    lineTo: (x: number, y: number) => calls.push(`line ${x},${y}`),
    arc: (x: number, y: number, r: number) => calls.push(`arc ${x},${y},${r}`),
    stroke: () => calls.push("stroke"),
    fill: () => calls.push("fill"),
  } as unknown as CanvasRenderingContext2D;
  return { ctx, calls };
}

describe("redrawStrokes", () => {
  it("clears the canvas, then draws a path per stroke and a dot per tap", () => {
    const { ctx, calls } = fakeContext();
    redrawStrokes(
      ctx,
      [
        [
          { x: 10, y: 10 },
          { x: 20, y: 30 },
        ],
        [{ x: 50, y: 60 }],
      ],
      16
    );
    expect(calls).toEqual([
      "clear 0,0,600,600",
      "begin",
      "move 10,10",
      "line 20,30",
      "stroke",
      "begin",
      "arc 50,60,8",
      "fill",
    ]);
  });

  it("only clears when there are no strokes left (the last one was undone)", () => {
    const { ctx, calls } = fakeContext();
    redrawStrokes(ctx, [], 16);
    expect(calls).toEqual(["clear 0,0,600,600"]);
  });
});

describe("request log helpers", () => {
  const entry = (id: number): LogEntry => ({
    id,
    time: "12:00:00",
    method: "GET",
    path: "/api/health",
    status: 200,
    ms: 10,
  });

  it("formats the time as HH:MM:SS with leading zeros", () => {
    expect(formatClock(new Date(2026, 0, 2, 3, 4, 5))).toBe("03:04:05");
    expect(formatClock(new Date(2026, 0, 2, 23, 59, 59))).toBe("23:59:59");
  });

  it("keeps only the newest lines, newest last", () => {
    let log: LogEntry[] = [];
    for (let i = 1; i <= LOG_LINES + 3; i++) log = appendLog(log, entry(i));
    expect(log).toHaveLength(LOG_LINES);
    expect(log[0].id).toBe(4);
    expect(log[log.length - 1].id).toBe(LOG_LINES + 3);
  });

  it("colours statuses by class: ok, client error, server error or failure", () => {
    expect(statusTone(200)).toBe("ok");
    expect(statusTone(302)).toBe("ok");
    expect(statusTone(429)).toBe("warn");
    expect(statusTone(503)).toBe("bad");
    expect(statusTone("ERR")).toBe("bad");
  });
});
