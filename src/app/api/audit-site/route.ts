import { NextRequest, NextResponse } from "next/server"
import { auditHtml } from "@/engines/site-audit"

export const runtime = "nodejs"

function normalizeUrl(input: string): string | null {
  let candidate = input.trim()
  if (!candidate) return null
  if (!/^https?:\/\//i.test(candidate)) candidate = `https://${candidate}`
  try {
    const parsed = new URL(candidate)
    return parsed.toString()
  } catch {
    return null
  }
}

export async function POST(req: NextRequest) {
  const { url } = (await req.json()) as { url?: string }
  const target = url ? normalizeUrl(url) : null
  if (!target) {
    return NextResponse.json({ error: "Enter a valid website URL." }, { status: 400 })
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10_000)
  const started = Date.now()

  try {
    const res = await fetch(target, {
      signal: controller.signal,
      redirect: "follow",
      headers: { "User-Agent": "Mozilla/5.0 (compatible; GrowthOSAuditBot/1.0)" },
    })
    const loadTimeMs = Date.now() - started
    const html = await res.text()
    const result = auditHtml(res.url || target, html, res.status, loadTimeMs)
    return NextResponse.json(result)
  } catch (err) {
    const timedOut = err instanceof Error && err.name === "AbortError"
    return NextResponse.json(
      { error: timedOut ? "That site took too long to respond." : "Couldn't reach that URL. Check it's correct and publicly accessible." },
      { status: 502 }
    )
  } finally {
    clearTimeout(timeout)
  }
}
