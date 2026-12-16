#!/usr/bin/env node
/**
 * IndexNow: tells Bing (and Yandex, Seznam, Naver) that pages on www.briks.au changed,
 * so they re-crawl now instead of weeks later. Google does not use IndexNow.
 *
 * Run AFTER a deploy is live (the key file must be reachable on the live site):
 *   node scripts/indexnow.mjs              # every URL in the live sitemap
 *   node scripts/indexnow.mjs / /about     # just these paths
 *
 * The key is public by design: it lives at https://www.briks.au/<key>.txt.
 */
const HOST = 'www.briks.au'
const KEY = '3c8b14ea3a19eb0808d1b335456aebfb'
const KEY_URL = `https://${HOST}/${KEY}.txt`

async function sitemapUrls() {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text()
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
}

async function main() {
  const args = process.argv.slice(2)
  const urls = args.length ? args.map((p) => `https://${HOST}${p.startsWith('/') ? p : `/${p}`}`) : await sitemapUrls()
  if (!urls.length) throw new Error('No URLs to submit')

  const keyCheck = await fetch(KEY_URL)
  if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
    throw new Error(`Key file not live at ${KEY_URL}. Deploy first, then run this.`)
  }

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_URL, urlList: urls.slice(0, 10000) }),
  })
  // 200 = accepted, 202 = accepted (key check pending). Anything else is a problem.
  console.log(`IndexNow: ${res.status} for ${urls.length} URL(s)`)
  if (res.status !== 200 && res.status !== 202) {
    console.error(await res.text())
    process.exit(1)
  }
}

main().catch((e) => {
  console.error(e.message)
  process.exit(1)
})
