import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDiary } from "../api/movies.js";

test("reads published diary watches and ignores unsafe links and non-diary activity", () => {
  const entry = (title, url, date) =>
    `<item><link>${url}</link><letterboxd:filmTitle>${title}</letterboxd:filmTitle><letterboxd:filmYear>2001</letterboxd:filmYear><letterboxd:watchedDate>${date}</letterboxd:watchedDate><tmdb:movieId>42</tmdb:movieId></item>`;
  const xml = `<rss><channel>${entry("First &amp; Second", "https://letterboxd.com/example/film/test", "2026-11-27")}${entry("Unsafe", "https://example.com", "2026-11-27")}${entry("Unwatched", "https://letterboxd.com/film/test", "")}</channel></rss>`;
  assert.deepEqual(parseDiary(xml), [
    {
      title: "First & Second",
      year: "2001",
      watched: "2026-11-27",
      url: "https://letterboxd.com/example/film/test",
      tmdb: "42",
    },
  ]);
  assert.deepEqual(parseDiary(xml, 0), []);
  assert.throws(() => parseDiary("<!DOCTYPE rss><rss/>"), /Unsupported/);
});
