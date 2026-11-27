import { XMLParser } from "fast-xml-parser";
import { CONFIG } from "../config.js";
const parser = new XMLParser({
  parseTagValue: false,
  processEntities: { maxTotalExpansions: 300, maxExpandedLength: 20000 },
  isArray: (name) => name === "item",
});
export function parseDiary(xml, limit = 8) {
  if (/<!DOCTYPE/i.test(xml)) throw new Error("Unsupported feed declaration");
  const entries = parser.parse(xml)?.rss?.channel?.item;
  return (entries || [])
    .filter(
      (item) => item["letterboxd:watchedDate"] && item["letterboxd:filmTitle"],
    )
    .flatMap((item) => {
      try {
        const url = new URL(item.link);
        if (url.protocol !== "https:" || url.hostname !== "letterboxd.com")
          return [];
        return [
          {
            title: item["letterboxd:filmTitle"],
            year: item["letterboxd:filmYear"] || "",
            watched: item["letterboxd:watchedDate"],
            url: url.href,
            tmdb: item["tmdb:movieId"],
          },
        ];
      } catch {
        return [];
      }
    })
    .slice(0, limit);
}
async function enrich(entry, token) {
  let poster = null;
  if (token) {
    try {
      const hasId = /^\d+$/.test(entry.tmdb || "");
      const path = hasId
        ? "movie/" + entry.tmdb
        : "search/movie?" +
          new URLSearchParams({
            query: entry.title,
            year: entry.year,
            include_adult: "false",
          });
      const response = await fetch("https://api.themoviedb.org/3/" + path, {
        headers: { Authorization: "Bearer " + token },
        signal: AbortSignal.timeout(3200),
      });
      if (response.ok) {
        const data = await response.json();
        const image = hasId ? data.poster_path : data.results?.[0]?.poster_path;
        if (/^\/[\w.-]+$/.test(image || ""))
          poster = "https://image.tmdb.org/t/p/w342" + image;
      }
    } catch {
      /* Maintain a usable diary during poster outages. */
    }
  }
  const { title, year, watched, url } = entry;
  return { title, year, watched, url, poster };
}
export default async function handler(req, res) {
  if (req.method !== "GET")
    return res
      .setHeader("Allow", "GET")
      .status(405)
      .json({ error: "Method not allowed" });
  const user = CONFIG.LETTERBOXD_USERNAME.trim();
  if (!/^[a-z0-9_]{1,32}$/i.test(user)) return res.status(200).json([]);
  try {
    const response = await fetch(
      "https://letterboxd.com/" + encodeURIComponent(user) + "/rss/",
      { signal: AbortSignal.timeout(4300) },
    );
    if (!response.ok) throw new Error("Letterboxd unavailable");
    const feed = await response.text();
    if (feed.length > 500000) throw new Error("Feed exceeds response limit");
    const entries = parseDiary(feed, Math.min(CONFIG.movies.limit, 12));
    const films = await Promise.all(
      entries.map((entry) => enrich(entry, process.env.TMDB_READ_ACCESS_TOKEN)),
    );
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=900, stale-while-revalidate=3600",
    );
    return res.status(200).json(films);
  } catch {
    return res.status(502).json({ error: "Film diary unavailable" });
  }
}
