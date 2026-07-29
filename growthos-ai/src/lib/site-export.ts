import type { Site, SiteSection } from "@/lib/types"

function accentHex(accent: Site["theme"]["accent"]) {
  if (accent === "growth") return "#16a34a"
  if (accent === "amber") return "#f59e0b"
  return "#6366f1"
}

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function renderSection(section: SiteSection, accent: string): string {
  switch (section.kind) {
    case "hero":
      return `<section style="padding:96px 32px;text-align:center">
        <h1 style="font-size:2.25rem;font-weight:600;margin:0">${esc(section.headline)}</h1>
        <p style="max-width:560px;margin:16px auto 0;color:#666">${esc(section.subheadline)}</p>
        ${section.ctaLabel ? `<a href="${esc(section.ctaUrl || "#")}" style="display:inline-block;margin-top:28px;padding:12px 28px;border-radius:8px;background:${accent};color:#fff;text-decoration:none;font-weight:500">${esc(section.ctaLabel)}</a>` : ""}
      </section>`
    case "features":
      return `<section style="padding:72px 32px">
        <h2 style="text-align:center;font-size:1.4rem;font-weight:600">${esc(section.headline)}</h2>
        <div style="display:flex;gap:32px;justify-content:center;flex-wrap:wrap;max-width:900px;margin:40px auto 0">
          ${(section.features ?? []).map((f) => `<div style="max-width:220px;text-align:center">
            <div style="width:32px;height:32px;border-radius:50%;background:${accent};margin:0 auto 8px"></div>
            <p style="font-weight:500;margin:0">${esc(f.title)}</p>
            <p style="font-size:0.85rem;color:#666;margin-top:4px">${esc(f.description)}</p>
          </div>`).join("")}
        </div>
      </section>`
    case "testimonial":
      return `<section style="padding:72px 32px;text-align:center;background:#f7f7f8">
        <h2 style="font-size:1.2rem;font-weight:600">${esc(section.headline)}</h2>
        <p style="max-width:560px;margin:16px auto 0;font-style:italic;color:#666">${esc(section.body)}</p>
      </section>`
    case "pricing":
      return `<section style="padding:72px 32px;text-align:center">
        <h2 style="font-size:1.4rem;font-weight:600">${esc(section.headline)}</h2>
        <p style="color:#666;margin-top:4px">${esc(section.subheadline)}</p>
        <p style="margin-top:12px">${esc(section.body)}</p>
        ${section.ctaLabel ? `<a href="${esc(section.ctaUrl || "#")}" style="display:inline-block;margin-top:20px;padding:12px 28px;border-radius:8px;background:${accent};color:#fff;text-decoration:none;font-weight:500">${esc(section.ctaLabel)}</a>` : ""}
      </section>`
    case "cta":
      return `<section style="padding:72px 32px;text-align:center;background:${accent}1a">
        <h2 style="font-size:1.4rem;font-weight:600">${esc(section.headline)}</h2>
        <p style="color:#666;margin-top:4px">${esc(section.subheadline)}</p>
        ${section.ctaLabel ? `<a href="${esc(section.ctaUrl || "#")}" style="display:inline-block;margin-top:20px;padding:12px 28px;border-radius:8px;background:${accent};color:#fff;text-decoration:none;font-weight:500">${esc(section.ctaLabel)}</a>` : ""}
      </section>`
    case "footer":
      return `<footer style="padding:24px 32px;text-align:center;font-size:0.8rem;color:#888;border-top:1px solid #eee">${esc(section.body)}</footer>`
  }
}

export function exportSiteToHtml(site: Site): string {
  const accent = accentHex(site.theme.accent)
  const body = site.sections.map((s) => renderSection(s, accent)).join("\n")
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(site.name)}</title>
<style>body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;margin:0;color:#111}</style>
</head>
<body>
${body}
</body>
</html>`
}

export function downloadSiteHtml(site: Site) {
  const html = exportSiteToHtml(site)
  const blob = new Blob([html], { type: "text/html" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = `${site.slug || "site"}.html`
  a.click()
  URL.revokeObjectURL(url)
}
