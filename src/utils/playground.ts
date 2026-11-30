export type Point = { x: number; y: number };
export type Prediction = { class: string; confidence: number };

export function displayPredictions(data: {
  predictions?: Prediction[];
  easter_egg?: boolean;
}): Prediction[] {
  return data.easter_egg === true
    ? [{ class: "You", confidence: 101 }]
    : data.predictions || [];
}

export type ErrorMessages = {
  byStatus: Record<number, string>;
  generic: string;
  /** Show the API's own message for statuses not listed in byStatus. */
  preferApiMessage: boolean;
};

const DEFAULT_ERRORS: ErrorMessages = {
  byStatus: {
    429: "Too many tries in a short time. Give it a minute and try again.",
    403: "Your browser could not be verified. Reload the page and try again.",
    504: "The model took too long to respond. Please try again.",
  },
  generic: "An error occurred",
  preferApiMessage: true,
};

/** What to tell the visitor when the API answered with an error status. */
export function describeError(
  status: number,
  apiMessage?: string | null,
  messages: ErrorMessages = DEFAULT_ERRORS
): string {
  return (
    messages.byStatus[status] ??
    (messages.preferApiMessage ? apiMessage : null) ??
    messages.generic
  );
}

/** Clears the canvas and draws the strokes again the way they are drawn live. */
export function redrawStrokes(
  ctx: CanvasRenderingContext2D,
  strokes: Point[][],
  lineWidth: number
): void {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.fillStyle = "#000000";
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const stroke of strokes) {
    if (stroke.length === 0) continue;
    if (stroke.length === 1) {
      ctx.beginPath();
      ctx.arc(stroke[0].x, stroke[0].y, lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    ctx.beginPath();
    ctx.moveTo(stroke[0].x, stroke[0].y);
    for (let i = 1; i < stroke.length; i++) {
      ctx.lineTo(stroke[i].x, stroke[i].y);
    }
    ctx.stroke();
  }
}

/**
 * One line of the request log shown in the playground. It holds only what the
 * visitor's own browser knows about its own requests: when, which method and
 * path (fixed strings from this site's code), the status and how long it took.
 * Never headers, tokens, request or response bodies, or anything from the server.
 */
export type LogEntry = {
  id: number;
  time: string;
  method: string;
  path: string;
  status: number | "ERR";
  ms: number;
};

export const LOG_LINES = 6;

/** HH:MM:SS in the visitor's own time zone. */
export function formatClock(date: Date): string {
  const two = (n: number) => String(n).padStart(2, "0");
  return `${two(date.getHours())}:${two(date.getMinutes())}:${two(date.getSeconds())}`;
}

/** The newest entries last; keeps at most `max`. */
export function appendLog(
  log: LogEntry[],
  entry: LogEntry,
  max: number = LOG_LINES
): LogEntry[] {
  return [...log, entry].slice(-max);
}

export function statusTone(status: LogEntry["status"]): "ok" | "warn" | "bad" {
  if (status === "ERR") return "bad";
  if (status >= 500) return "bad";
  if (status >= 400) return "warn";
  return "ok";
}
