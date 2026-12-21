// IndexNow ping for recruiter-i.club (Bing and other IndexNow engines).
// Usage: node scripts/indexnow-ping.mjs <url> [url...]
// The key is public by design: it is served at /<key>.txt on the site.
const KEY = "22c35488ff834b325b8206cd0c3516a6";
const HOST = "www.recruiter-i.club";

const urls = process.argv.slice(2);
if (urls.length === 0) {
  console.error("Usage: node scripts/indexnow-ping.mjs <url> [url...]");
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList: urls,
  }),
});
console.log(`IndexNow response: ${res.status} ${res.statusText}`);
const text = await res.text();
if (text) console.log(text);
process.exit(res.status === 200 || res.status === 202 ? 0 : 1);
