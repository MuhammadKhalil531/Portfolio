import { writeFile, mkdir } from "node:fs/promises";

const sites = {
  "wallstreet-indexx": "https://wallstreet.indexx.ai/",
  indexx: "https://indexx.ai",
  bitcoinyay: "https://www.bitcoinyay.com/",
  incorporight: "https://incorporight.com/",
  droppgroup: "https://droppgroup.xyz/",
  "honeycomb-erp": "https://drl.com.pk/honeycomb-erp-professional/",
  "dog-race-stunt-show":
    "https://play.google.com/store/apps/details?id=com.gamesgear.dog.race.stunt.show",
};

const UA =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
const out = new URL("../public/logos/", import.meta.url).pathname;
await mkdir(out, { recursive: true });

const get = (url) =>
  fetch(url, { headers: { "User-Agent": UA }, redirect: "follow", signal: AbortSignal.timeout(20000) });

function parseLinks(html) {
  const found = [];
  for (const tag of html.match(/<link\b[^>]*>/gi) ?? []) {
    const attr = (n) => tag.match(new RegExp(`${n}\\s*=\\s*["']([^"']*)["']`, "i"))?.[1];
    const rel = (attr("rel") ?? "").toLowerCase();
    const href = attr("href");
    if (!href || !rel.includes("icon")) continue;
    const sz = parseInt((attr("sizes") ?? "0").split("x")[0], 10) || 0;
    found.push({ rel, href, size: sz, svg: /\.svg(\?|$)/i.test(href) || attr("type") === "image/svg+xml" });
  }
  return found;
}

function candidates(links, base, domain) {
  const apple = links.filter((l) => l.rel.includes("apple-touch-icon")).sort((a, b) => b.size - a.size);
  const icons = links
    .filter((l) => !l.rel.includes("apple-touch-icon"))
    .sort((a, b) => (b.svg ? 9999 : b.size) - (a.svg ? 9999 : a.size));
  return [
    ...apple.map((l) => l.href),
    ...icons.map((l) => l.href),
    "/favicon.ico",
  ]
    .map((h) => new URL(h, base).href)
    .concat(`https://www.google.com/s2/favicons?domain=${domain}&sz=128`);
}

function meta(html, prop) {
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    if (!new RegExp(`(property|name)\\s*=\\s*["']${prop}["']`, "i").test(tag)) continue;
    const v = tag.match(/content\s*=\s*["']([^"']*)["']/i)?.[1];
    if (v) return v.replace(/&amp;/g, "&");
  }
}

function extOf(type, url) {
  if (type.includes("svg")) return "svg";
  if (type.includes("png")) return "png";
  if (type.includes("jpeg") || type.includes("jpg")) return "jpg";
  if (type.includes("webp")) return "webp";
  if (type.includes("icon") || type.includes("ico")) return "ico";
  return url.split("?")[0].split(".").pop().slice(0, 4) || "png";
}

const manifest = {};
const failed = [];

for (const [slug, url] of Object.entries(sites)) {
  const domain = new URL(url).hostname;
  let list = [`${new URL(url).origin}/favicon.ico`, `https://www.google.com/s2/favicons?domain=${domain}&sz=128`];
  try {
    const res = await get(url);
    const html = await res.text();
    list = candidates(parseLinks(html), res.url, domain);
    if (domain === "play.google.com") {
      const og = meta(html, "og:image");
      if (og) list.unshift(new URL(og, res.url).href);
      const title = meta(html, "og:title")?.replace(/\s+-\s+Apps on Google Play\s*$/i, "");
      console.log(`  ${slug} og:title: ${title ?? "(none)"}`);
    }
  } catch (e) {
    console.error(`! ${slug}: page fetch failed (${e.message}), using fallbacks`);
  }
  let saved = false;
  for (const c of list) {
    try {
      const r = await get(c);
      const type = (r.headers.get("content-type") ?? "").toLowerCase();
      if (!r.ok || type.includes("text/html")) continue;
      const buf = Buffer.from(await r.arrayBuffer());
      if (buf.length < 100) continue;
      const file = `${slug}.${extOf(type, c)}`;
      await writeFile(out + file, buf);
      manifest[slug] = file;
      console.log(`+ ${slug}: ${file} (${c})`);
      saved = true;
      break;
    } catch {
      /* try next */
    }
  }
  if (!saved) {
    failed.push(slug);
    console.error(`! ${slug}: no logo found`);
  }
}

await writeFile(out + "manifest.json", JSON.stringify(manifest, null, 2) + "\n");
console.log("\nDownloaded:", Object.keys(manifest).join(", ") || "none");
console.log("Failed:", failed.join(", ") || "none");
