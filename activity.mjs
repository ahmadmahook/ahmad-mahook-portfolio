import { execFileSync } from "node:child_process";
import { profiles } from "./content.mjs";
const sources = {
  chess: "https://api.chess.com/pub/player/ahmadmahook/stats",
  cinema: profiles.cinema + "rss/",
};
export function activity(id) {
  if (process.env.REFRESH)
    try {
      const data = execFileSync(
        "curl",
        ["-A", "Portfolio/1.0", "-fsSL", "--max-time", "8", sources[id]],
        { encoding: "utf8" },
      );
      if (id === "chess") {
        const { rating, date } = JSON.parse(data).chess_rapid.last;
        if (Number.isInteger(rating))
          return `Rapid · ${rating} · ${new Date(date * 1000).toISOString().slice(0, 10)}`;
      } else {
        const item = data
          .split("<item>")
          .find((row) => row.includes("<letterboxd:watchedDate>"));
        const title = item.match(/<letterboxd:filmTitle>([^<]+)/)[1],
          date = item.match(/<letterboxd:watchedDate>([\d-]+)/)[1];
        return `Watched ${date} · ${title}`;
      }
    } catch {
      console.warn("Using dated snapshot for", id);
    }
  return {
    chess: "Rapid · 1281 · 2026-12-19",
    cinema: "Watched 2026-12-15 · Crazy, Stupid, Love.",
  }[id];
}
