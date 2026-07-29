export interface AuditFinding {
  id: string
  label: string
  status: "pass" | "warn" | "fail"
  detail: string
}

export interface SiteAuditResult {
  url: string
  statusCode: number
  loadTimeMs: number
  score: number
  findings: AuditFinding[]
}

function stripTags(html: string): string {
  return html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ")
}

function matchOne(html: string, re: RegExp): string | null {
  const m = html.match(re)
  return m ? m[1].trim() : null
}

// Pure function: HTML in, findings out. No network calls here (the API
// route does the fetch), so this is unit-testable and reused by both
// onboarding and the SEO + AI GEO Engine module without duplicating logic.
export function auditHtml(url: string, html: string, statusCode: number, loadTimeMs: number): SiteAuditResult {
  const findings: AuditFinding[] = []
  const isHttps = url.startsWith("https://")

  findings.push({
    id: "https",
    label: "HTTPS",
    status: isHttps ? "pass" : "fail",
    detail: isHttps ? "Site is served over HTTPS." : "Site is not served over HTTPS, this is both a security and a search-ranking issue.",
  })

  const title = matchOne(html, /<title[^>]*>([\s\S]*?)<\/title>/i)
  if (!title) {
    findings.push({ id: "title", label: "Title tag", status: "fail", detail: "No <title> tag found." })
  } else if (title.length < 15 || title.length > 65) {
    findings.push({ id: "title", label: "Title tag", status: "warn", detail: `Title is ${title.length} characters ("${title}"). Aim for 15-65 so it doesn't get cut off in search results.` })
  } else {
    findings.push({ id: "title", label: "Title tag", status: "pass", detail: `"${title}" (${title.length} characters).` })
  }

  const metaDesc = matchOne(html, /<meta[^>]+name=["']description["'][^>]+content=["']([\s\S]*?)["'][^>]*>/i)
    ?? matchOne(html, /<meta[^>]+content=["']([\s\S]*?)["'][^>]+name=["']description["'][^>]*>/i)
  if (!metaDesc) {
    findings.push({ id: "meta-description", label: "Meta description", status: "fail", detail: "No meta description found, search engines will generate their own snippet." })
  } else if (metaDesc.length < 50 || metaDesc.length > 160) {
    findings.push({ id: "meta-description", label: "Meta description", status: "warn", detail: `${metaDesc.length} characters. Aim for 50-160.` })
  } else {
    findings.push({ id: "meta-description", label: "Meta description", status: "pass", detail: `${metaDesc.length} characters, in range.` })
  }

  const h1Matches = [...html.matchAll(/<h1[^>]*>/gi)]
  if (h1Matches.length === 0) {
    findings.push({ id: "h1", label: "H1 heading", status: "fail", detail: "No H1 found on the page." })
  } else if (h1Matches.length > 1) {
    findings.push({ id: "h1", label: "H1 heading", status: "warn", detail: `${h1Matches.length} H1 tags found, most guidance recommends exactly one per page.` })
  } else {
    findings.push({ id: "h1", label: "H1 heading", status: "pass", detail: "Exactly one H1 found." })
  }

  const hasViewport = /<meta[^>]+name=["']viewport["']/i.test(html)
  findings.push({ id: "viewport", label: "Mobile viewport tag", status: hasViewport ? "pass" : "fail", detail: hasViewport ? "Viewport meta tag present." : "No viewport meta tag, the page likely isn't optimized for mobile." })

  const hasCanonical = /<link[^>]+rel=["']canonical["']/i.test(html)
  findings.push({ id: "canonical", label: "Canonical tag", status: hasCanonical ? "pass" : "warn", detail: hasCanonical ? "Canonical URL is set." : "No canonical tag found." })

  const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0])
  const imgsMissingAlt = imgTags.filter((tag) => !/\balt\s*=\s*["'][^"']*["']/i.test(tag) || /\balt\s*=\s*["']\s*["']/i.test(tag))
  if (imgTags.length > 0) {
    const pct = Math.round((imgsMissingAlt.length / imgTags.length) * 100)
    findings.push({
      id: "alt-text",
      label: "Image alt text",
      status: imgsMissingAlt.length === 0 ? "pass" : pct > 50 ? "fail" : "warn",
      detail: `${imgTags.length - imgsMissingAlt.length}/${imgTags.length} images have alt text.`,
    })
  }

  const textOnly = stripTags(html).replace(/\s+/g, " ").trim()
  const wordCount = textOnly ? textOnly.split(" ").length : 0
  findings.push({
    id: "word-count",
    label: "Content length",
    status: wordCount < 200 ? "warn" : "pass",
    detail: `${wordCount.toLocaleString()} words of visible text.`,
  })

  findings.push({
    id: "load-time",
    label: "Response time",
    status: loadTimeMs < 1000 ? "pass" : loadTimeMs < 2500 ? "warn" : "fail",
    detail: `Server responded in ${loadTimeMs}ms.`,
  })

  const weight: Record<AuditFinding["status"], number> = { pass: 100, warn: 55, fail: 0 }
  const score = Math.round(findings.reduce((sum, f) => sum + weight[f.status], 0) / findings.length)

  return { url, statusCode, loadTimeMs, score, findings }
}
