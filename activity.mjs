import { execFileSync } from "node:child_process";

// Chess.com chess_rapid.last, retained for offline builds and API failures.
const snapshot = { rating: 1274, date: 1797798817 };
export function activity() {
  let last = snapshot;
  if (process.env.REFRESH) {
    try {
      const data = execFileSync("curl", [
        "-A", "Portfolio/1.0", "-fsSL", "--max-time", "8",
        "https://api.chess.com/pub/player/ahmadmahook/stats",
      ], { encoding: "utf8" });
      const { rating, date } = JSON.parse(data).chess_rapid.last;
      if (Number.isInteger(rating) && rating > 0 && Number.isInteger(date) &&
          date >= last.date && date <= Date.now() / 1000)
        last = { rating, date };
    } catch {
      console.warn("Using dated Chess.com snapshot");
    }
  }
  return `Rapid ${last.rating} · Updated ${new Date(last.date * 1000).toISOString().slice(0, 10)}`;
}
