import type { CreativeTemplate } from "@/engines/creative/templates"

// Static, non-interactive scaled preview, used in the template picker only.
// The real editable canvas uses LayerNode with drag handlers; this is just
// a visual thumbnail.
export function TemplatePreview({ template, size = 140 }: { template: CreativeTemplate; size?: number }) {
  const canvasWidth = Math.max(...template.layers.map((l) => l.x + l.width), 1080)
  const canvasHeight = Math.max(...template.layers.map((l) => l.y + l.height), 1080)
  const scale = size / Math.max(canvasWidth, canvasHeight)

  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-md border border-border"
      style={{ width: canvasWidth * scale, height: canvasHeight * scale }}
    >
      <div style={{ width: canvasWidth, height: canvasHeight, transform: `scale(${scale})`, transformOrigin: "top left", position: "absolute" }}>
        {template.layers.map((layer) => {
          const style: React.CSSProperties = { position: "absolute", left: layer.x, top: layer.y, width: layer.width, height: layer.height, opacity: layer.opacity }
          if (layer.type === "text") {
            return (
              <div key={layer.id} style={{ ...style, fontSize: layer.fontSize, color: layer.color, fontWeight: layer.fontWeight, textAlign: layer.align, display: "flex", alignItems: "center", justifyContent: layer.align === "center" ? "center" : layer.align === "right" ? "flex-end" : "flex-start", fontFamily: "var(--font-display)", lineHeight: 1.1 }}>
                {layer.text}
              </div>
            )
          }
          return <div key={layer.id} style={{ ...style, background: layer.fill, borderRadius: layer.type === "circle" ? "9999px" : 8 }} />
        })}
      </div>
    </div>
  )
}
