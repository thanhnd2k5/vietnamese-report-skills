/**
 * Shared SVG primitives for academic technical diagrams (monochrome-first default,
 * customizable via PALETTE or per-primitive options). Compatible with render_diagrams.mjs.
 */

export const PALETTE = {
  bg: "#FFFFFF",
  ink: "#000000",
  stroke: "#000000",
  strokeMuted: "#374151",
  borderLight: "#9CA3AF",
  fillTint: "#F3F4F6",
  fillStrong: "#E5E7EB",
  textMuted: "#1F2937",
};

export function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function svgDoc(width, height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="display:block;">
  <defs>
    <style>
      text { font-family: "Segoe UI", Arial, Helvetica, sans-serif; }
      .halo { paint-order: stroke; stroke: #FFFFFF; stroke-width: 7px; stroke-linejoin: round; }
      .halo-sm { paint-order: stroke; stroke: #FFFFFF; stroke-width: 5px; stroke-linejoin: round; }
    </style>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9.2 5 L 0 8.8 z" fill="${PALETTE.stroke}"/>
    </marker>
    <marker id="arrow-muted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9.2 5 L 0 8.8 z" fill="${PALETTE.strokeMuted}"/>
    </marker>
    <marker id="arrow-open" viewBox="0 0 12 12" refX="10.5" refY="6" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
      <path d="M 1.5 1.5 L 10.5 6 L 1.5 10.5" fill="none" stroke="${PALETTE.strokeMuted}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="${width}" height="${height}" fill="${PALETTE.bg}"/>
  ${body}
</svg>`;
}

/** Build a diagram spec object ready for render_diagrams.mjs. */
export function buildSvgDiagram({ name, width, height, body, scale = 2 }) {
  return {
    name,
    width,
    scale,
    body: svgDoc(width, height, body),
  };
}

export function textLines(cx, cy, lines, {
  size = 13,
  weight = 400,
  fill = PALETTE.ink,
  lineHeight = 1.32,
  anchor = "middle",
  cls = "",
  style = "",
} = {}) {
  const arr = Array.isArray(lines) ? lines : String(lines).split("\n");
  const step = size * lineHeight;
  const startY = cy - ((arr.length - 1) * step) / 2;
  const clsAttr = cls ? ` class="${cls}"` : "";
  const styleAttr = style ? ` ${style}` : "";
  return arr
    .map((line, i) => {
      const y = (startY + i * step).toFixed(1);
      return `<text x="${cx}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" font-size="${size}" font-weight="${weight}" fill="${fill}"${clsAttr}${styleAttr}>${esc(line)}</text>`;
    })
    .join("\n");
}

export function polyline(pts, {
  stroke = PALETTE.stroke,
  width = 1.6,
  dashed = false,
  markerEnd = "",
  markerStart = "",
} = {}) {
  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
  const dashAttr = dashed ? ' stroke-dasharray="6 4"' : "";
  const endAttr = markerEnd ? ` marker-end="url(#${markerEnd})"` : "";
  const startAttr = markerStart ? ` marker-start="url(#${markerStart})"` : "";
  return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"${dashAttr}${startAttr}${endAttr}/>`;
}

export function drawActor(cx, cy, labelLines, {
  stroke = PALETTE.stroke,
  scale = 1,
} = {}) {
  const r = 10 * scale;
  const headCy = cy - 26 * scale;
  const neckY = headCy + r;
  const torsoEnd = neckY + 21 * scale;
  const armY = neckY + 7 * scale;
  const armSpan = 14 * scale;
  const legSpan = 12 * scale;
  const footY = torsoEnd + 16 * scale;
  const labelY = footY + 15 * scale;

  return `
  <g>
    <circle cx="${cx}" cy="${headCy}" r="${r}" fill="#FFFFFF" stroke="${stroke}" stroke-width="1.8"/>
    <line x1="${cx}" y1="${neckY}" x2="${cx}" y2="${torsoEnd}" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="${cx - armSpan}" y1="${armY}" x2="${cx + armSpan}" y2="${armY}" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="${cx}" y1="${torsoEnd}" x2="${cx - legSpan}" y2="${footY}" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="${cx}" y1="${torsoEnd}" x2="${cx + legSpan}" y2="${footY}" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
    ${textLines(cx, labelY, labelLines, { size: 13.5, weight: 700, fill: PALETTE.ink, lineHeight: 1.25 })}
  </g>`;
}

export function drawUseCase(cx, cy, rx, ry, labelLines, {
  fill = "#FFFFFF",
  stroke = PALETTE.stroke,
  strokeWidth = 1.6,
  fontSize = 13,
  fontWeight = 500,
} = {}) {
  return `
  <g>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>
    ${textLines(cx, cy, labelLines, { size: fontSize, weight: fontWeight, fill: PALETTE.ink, lineHeight: 1.25 })}
  </g>`;
}

export function drawPackage(x, y, w, h, title, {
  tabW = 200,
  tabH = 26,
  fill = "#FFFFFF",
  tabFill = "#FFFFFF",
  stroke = PALETTE.stroke,
} = {}) {
  return `
  <g>
    <path d="M ${x} ${y + 3} Q ${x} ${y} ${x + 3} ${y} L ${x + tabW - 10} ${y} L ${x + tabW} ${y + tabH} L ${x} ${y + tabH} Z" fill="${tabFill}" stroke="${stroke}" stroke-width="1.3"/>
    <rect x="${x}" y="${y + tabH}" width="${w}" height="${h - tabH}" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>
    <text x="${x + 12}" y="${y + tabH / 2}" dominant-baseline="central" font-size="13" font-weight="700" fill="${PALETTE.ink}">${esc(title)}</text>
  </g>`;
}

export function drawFlowRect(cx, cy, w, h, lines, {
  rx = 4,
  fill = "#FFFFFF",
  stroke = PALETTE.stroke,
  strokeWidth = 1.6,
  fontSize = 13.5,
  fontWeight = 500,
  textFill = PALETTE.ink,
  dashed = false,
} = {}) {
  const x = cx - w / 2;
  const y = cy - h / 2;
  const dashAttr = dashed ? ' stroke-dasharray="6 4"' : "";
  return `
  <g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"${dashAttr}/>
    ${textLines(cx, cy, lines, { size: fontSize, weight: fontWeight, fill: textFill, lineHeight: 1.32 })}
  </g>`;
}

export function drawDiamond(cx, cy, w, h, lines, {
  fill = "#FFFFFF",
  stroke = PALETTE.stroke,
  strokeWidth = 1.6,
  fontSize = 13,
  fontWeight = 600,
} = {}) {
  const hw = w / 2;
  const hh = h / 2;
  const pts = `${cx},${cy - hh} ${cx + hw},${cy} ${cx},${cy + hh} ${cx - hw},${cy}`;
  return `
  <g>
    <polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"/>
    ${textLines(cx, cy, lines, { size: fontSize, weight: fontWeight, fill: PALETTE.ink, lineHeight: 1.25 })}
  </g>`;
}

/** Render edge label with white stroke halo so text crossing connector lines stays crisp. */
export function drawEdgeLabel(cx, cy, lines, {
  size = 12,
  weight = 600,
  fill = PALETTE.ink,
  cls = "halo",
} = {}) {
  return textLines(cx, cy, lines, {
    size,
    weight,
    fill,
    lineHeight: 1.2,
    cls,
  });
}

/**
 * Monochrome 24x24 line-art technical icons (consistent stroke-width 1.7, #000000)
 * for HLD, deployment topology, network/security, and concept overview diagrams.
 */
export const ICONS = {
  browser:
    '<rect x="2.5" y="4" width="19" height="16" rx="2"/><line x1="2.5" y1="9" x2="21.5" y2="9"/><circle cx="5.5" cy="6.5" r="0.6" fill="currentColor"/><circle cx="8.2" cy="6.5" r="0.6" fill="currentColor"/>',
  user:
    '<circle cx="12" cy="8" r="3.8"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  gateway:
    '<path d="M3 12h6.5l4-5.5H20.5"/><path d="M9.5 12l4 5.5H20.5"/><path d="M18 4.5l2.5 2-2.5 2"/><path d="M18 15.5l2.5 2-2.5 2"/>',
  api:
    '<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><circle cx="6.8" cy="7.5" r="0.7" fill="currentColor"/><circle cx="6.8" cy="16.5" r="0.7" fill="currentColor"/><line x1="10.5" y1="7.5" x2="17.5" y2="7.5"/><line x1="10.5" y1="16.5" x2="17.5" y2="16.5"/>',
  transfer:
    '<path d="M4 8.5h15.5"/><path d="M16.5 5.5l3 3-3 3"/><path d="M20 15.5H4.5"/><path d="M7.5 12.5l-3 3 3 3"/>',
  worker:
    '<circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1.8"/><path d="M12 3.5V7.4M12 16.6V20.5M3.5 12H7.4M16.6 12H20.5M6 6l2.7 2.7M15.3 15.3L18 18M18 6l-2.7 2.7M8.7 15.3L6 18"/>',
  storage:
    '<rect x="3" y="4.5" width="18" height="15" rx="2"/><line x1="3" y1="14" x2="21" y2="14"/><line x1="7" y1="9.2" x2="17" y2="9.2"/><circle cx="7" cy="16.8" r="0.7" fill="currentColor"/><circle cx="10.2" cy="16.8" r="0.7" fill="currentColor"/>',
  database:
    '<ellipse cx="12" cy="6" rx="7" ry="2.6"/><path d="M5 6v12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6"/><path d="M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6"/>',
  shield:
    '<path d="M12 3l7 3v5.2c0 4.5-3 8.1-7 9.8-4-1.7-7-5.3-7-9.8V6l7-3z"/><path d="M9.3 12l1.8 1.9 3.8-3.8"/>',
  lock:
    '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/><circle cx="12" cy="15.5" r="1.1" fill="currentColor"/>',
  file:
    '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="15" y2="16"/>',
  cloud:
    '<path d="M7.2 18.2h9.8a3.8 3.8 0 0 0 .8-7.5A5.2 5.2 0 0 0 7.6 9.3 3.6 3.6 0 0 0 7.2 18.2z"/>',
};

/** Render a built-in monochrome SVG icon from ICONS at (x, y). */
export function drawIcon(name, x, y, size = 20, {
  stroke = PALETTE.stroke,
  strokeWidth = 1.7,
} = {}) {
  const paths = ICONS[name];
  if (!paths) {
    throw new Error(`Unknown SVG icon "${name}". Available: ${Object.keys(ICONS).join(", ")}`);
  }
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${stroke}" color="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
}

/** Render a classic white/black database or storage cylinder with optional icon. */
export function drawCylinder(x, y, w, h, title, lines = [], {
  ry = 9,
  stroke = PALETTE.stroke,
  strokeWidth = 1.5,
  titleSize = 13,
  bodySize = 11.8,
  lineHeight = 1.36,
  icon = "",
  iconSize = 17,
} = {}) {
  const rx = w / 2;
  const cx = x + rx;
  const topCy = y + ry;
  const botCy = y + h - ry;
  const bodyTop = y + ry * 2;
  const bodyH = h - ry * 2;
  const arr = Array.isArray(lines) ? lines : lines ? [String(lines)] : [];
  const hasLines = arr.length > 0;
  const step = bodySize * lineHeight;
  const bodyBlockH = hasLines ? arr.length * step : 0;
  const titleH = titleSize * 1.25;
  const gap = hasLines ? 4 : 0;
  const totalTextH = titleH + gap + bodyBlockH;
  const textTop = bodyTop + (bodyH - totalTextH) / 2;
  const titleY = textTop + titleH / 2;
  const bodyCy = textTop + titleH + gap + bodyBlockH / 2;

  let titleMarkup;
  if (icon && ICONS[icon]) {
    const approxTitleW = String(title).length * titleSize * 0.58;
    const totalRowW = iconSize + 6 + approxTitleW;
    const iconX = cx - totalRowW / 2;
    const titleX = iconX + iconSize + 6;
    titleMarkup = `
      ${drawIcon(icon, iconX.toFixed(1), (titleY - iconSize / 2).toFixed(1), iconSize, { stroke })}
      <text x="${titleX.toFixed(1)}" y="${titleY.toFixed(1)}" text-anchor="start" dominant-baseline="central" font-size="${titleSize}" font-weight="700" fill="${PALETTE.ink}">${esc(title)}</text>
    `;
  } else {
    titleMarkup = `<text x="${cx}" y="${titleY.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="${titleSize}" font-weight="700" fill="${PALETTE.ink}">${esc(title)}</text>`;
  }

  return `
  <g>
    <path d="M ${x},${topCy} L ${x},${botCy} A ${rx},${ry} 0 0 0 ${x + w},${botCy} L ${x + w},${topCy} Z" fill="#FFFFFF" stroke="${stroke}" stroke-width="${strokeWidth}"/>
    <ellipse cx="${cx}" cy="${topCy}" rx="${rx}" ry="${ry}" fill="#FFFFFF" stroke="${stroke}" stroke-width="${strokeWidth}"/>
    ${titleMarkup}
    ${hasLines ? textLines(cx, bodyCy, arr, { size: bodySize, weight: 400, fill: PALETTE.textMuted, lineHeight }) : ""}
  </g>`;
}

/**
 * Render an academic component box with an optional monochrome icon ("left" or "top").
 */
export function drawNodeCard(x, y, w, h, title, lines = [], {
  icon = "",
  iconPos = "left",
  iconSize = 22,
  stroke = PALETTE.stroke,
  strokeWidth = 1.5,
  dashed = false,
  rx = 4,
  titleSize = 13.5,
  bodySize = 12,
  lineHeight = 1.35,
} = {}) {
  const dashAttr = dashed ? ' stroke-dasharray="6 4"' : "";
  const arr = Array.isArray(lines) ? lines : lines ? [String(lines)] : [];
  const hasLines = arr.length > 0;
  const step = bodySize * lineHeight;
  const bodyBlockH = hasLines ? arr.length * step : 0;
  const titleH = titleSize * 1.25;
  const gap = hasLines ? 4 : 0;

  if (icon && ICONS[icon] && iconPos === "top") {
    const cx = x + w / 2;
    const iconGap = 6;
    const totalH = iconSize + iconGap + titleH + gap + bodyBlockH;
    const topY = y + (h - totalH) / 2;
    const titleY = topY + iconSize + iconGap + titleH / 2;
    const bodyCy = topY + iconSize + iconGap + titleH + gap + bodyBlockH / 2;
    return `
    <g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="#FFFFFF" stroke="${stroke}" stroke-width="${strokeWidth}"${dashAttr}/>
      ${drawIcon(icon, (cx - iconSize / 2).toFixed(1), topY.toFixed(1), iconSize, { stroke })}
      <text x="${cx}" y="${titleY.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="${titleSize}" font-weight="700" fill="${PALETTE.ink}">${esc(title)}</text>
      ${hasLines ? textLines(cx, bodyCy, arr, { size: bodySize, weight: 400, fill: PALETTE.textMuted, lineHeight }) : ""}
    </g>`;
  }

  if (icon && ICONS[icon]) {
    const padL = 14;
    const badgeW = iconSize + 10;
    const badgeX = x + padL;
    const badgeY = y + (h - badgeW) / 2;
    const textX = badgeX + badgeW + 12;
    const totalTextH = titleH + gap + bodyBlockH;
    const topY = y + (h - totalTextH) / 2;
    const titleY = topY + titleH / 2;
    const bodyCy = topY + titleH + gap + bodyBlockH / 2;
    return `
    <g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="#FFFFFF" stroke="${stroke}" stroke-width="${strokeWidth}"${dashAttr}/>
      <rect x="${badgeX.toFixed(1)}" y="${badgeY.toFixed(1)}" width="${badgeW}" height="${badgeW}" rx="4" fill="#FFFFFF" stroke="${PALETTE.borderLight}" stroke-width="1.1"/>
      ${drawIcon(icon, (badgeX + 5).toFixed(1), (badgeY + 5).toFixed(1), iconSize, { stroke })}
      <text x="${textX.toFixed(1)}" y="${titleY.toFixed(1)}" text-anchor="start" dominant-baseline="central" font-size="${titleSize}" font-weight="700" fill="${PALETTE.ink}">${esc(title)}</text>
      ${hasLines ? textLines(textX.toFixed(1), bodyCy, arr, { size: bodySize, weight: 400, fill: PALETTE.textMuted, lineHeight, anchor: "start" }) : ""}
    </g>`;
  }

  const cx = x + w / 2;
  const totalH = titleH + gap + bodyBlockH;
  const topY = y + (h - totalH) / 2;
  const titleY = topY + titleH / 2;
  const bodyCy = topY + titleH + gap + bodyBlockH / 2;
  return `
  <g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="#FFFFFF" stroke="${stroke}" stroke-width="${strokeWidth}"${dashAttr}/>
    <text x="${cx}" y="${titleY.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="${titleSize}" font-weight="700" fill="${PALETTE.ink}">${esc(title)}</text>
    ${hasLines ? textLines(cx, bodyCy, arr, { size: bodySize, weight: 400, fill: PALETTE.textMuted, lineHeight }) : ""}
  </g>`;
}
