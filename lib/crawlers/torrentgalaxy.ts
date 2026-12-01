import * as cheerio from "cheerio";
import type { TorrentEntry } from "@/lib/catalog/types";
import { fetchWithTimeout, sizeToBytes, slugify } from "./utils";

const BASE = "https://torrentgalaxy.info";

async function fetchEntries(path: string): Promise<TorrentEntry[]> {
  try {
    const response = await fetchWithTimeout(`${BASE}${path}`, 6000);
    if (!response.ok) return [];
    const $ = cheerio.load(await response.text());
    const entries: TorrentEntry[] = [];
    $(".tgxtablerow").each((_, row) => {
      const item = $(row);
      const link = item.find('a[href^="/post-detail/"]').first();
      const name = link.attr("title") || link.text().trim();
      const href = link.attr("href");
      const magnet = item.find('a[href^="magnet:"]').first().attr("href") || "";
      const hash = magnet.match(/btih:([a-f0-9]{40})/i)?.[1]?.toLowerCase();
      if (!name || !href || !hash) return;
      const health = item.find('[title="Seeders/Leechers"]').first().find("b");
      const size = item.find(".badge-secondary").filter((_, el) => /\d\s*(?:KiB|MiB|GiB|TiB|KB|MB|GB|TB)/i.test($(el).text())).first().text();
      const text = item.text();
      entries.push({ id: hash, name, slug: slugify(name), publishedAt: new Date().toISOString(), description: "", canonicalUrl: new URL(href, BASE).href, magnetUrl: magnet.replace(/^magnet:/, ""), magnetHash: hash, seeders: parseInt(health.eq(0).text(), 10) || 0, leechers: parseInt(health.eq(1).text(), 10) || 0, sizeInBytes: sizeToBytes(size), category: "Other", source: "TorrentGalaxy", isNsfw: /\b(xxx|porn|hentai|jav|nsfw|erotica|adult|18\+)\b/i.test(name + " " + text) });
    });
    return entries;
  } catch (error) {
    console.error("[TorrentGalaxy] Fetch failed:", error);
    return [];
  }
}
export const searchTorrentGalaxy = (query: string) => fetchEntries(`/get-posts/?keywords=${encodeURIComponent(query)}`);
export const latestTorrentGalaxy = () => fetchEntries("/");
