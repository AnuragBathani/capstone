"""Generate the Capstone diagram pack from diagram_specs.py."""

import argparse
from html import escape
from pathlib import Path

from diagram_specs import DIAGRAMS

WIDTH = 1280
INK = "#14243c"
MUTED = "#475a72"
LINE = "#536984"
PALETTE = {
    "event": ("#315b86", "#eaf3fd"),
    "ci": ("#087466", "#e8f5f1"),
    "security": ("#8b510c", "#fcf1df"),
    "delivery": ("#4b51a8", "#edf0fc"),
    "infra": ("#704f9d", "#f3edfa"),
    "agent": ("#8d3a68", "#faedf5"),
    "output": ("#335e81", "#e9f1f8"),
    "stop": ("#a3383e", "#fbecee"),
    "decision": ("#78623b", "#fffbec"),
}


def box(x, y, w, h, fill, stroke="none", radius=12):
    return (
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" '
        f'fill="{fill}" stroke="{stroke}"/>'
    )


def label(x, y, value, size=16, color=INK, weight=400, anchor="start", tracking=0):
    return (
        f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}" '
        f'font-weight="{weight}" text-anchor="{anchor}" letter-spacing="{tracking}">'
        f"{escape(value)}</text>"
    )


def port(card, side, offset=0):
    x, y, w, h = card.bounds
    return {
        "left": (x, y + h // 2 + offset),
        "right": (x + w, y + h // 2 + offset),
        "top": (x + w // 2 + offset, y),
        "bottom": (x + w // 2 + offset, y + h),
    }[side]


def link_points(link, cards):
    return [
        port(cards[link.source], link.start, link.start_offset),
        *link.bends,
        port(cards[link.target], link.end, link.end_offset),
    ]


def render_svg(diagram):
    cards = {card.key: card for card in diagram.cards}
    parts = [
        (
            f'<svg xmlns="http://www.w3.org/2000/svg" width="{WIDTH}" height="{diagram.height}" '
            f'viewBox="0 0 {WIDTH} {diagram.height}" role="img" aria-labelledby="title description" '
            'font-family="Liberation Sans, Arial, sans-serif">'
        ),
        f'<title id="title">{escape(diagram.title)}</title>',
        f'<desc id="description">{escape(diagram.subtitle)}</desc>',
        "<defs>",
        (
            '<marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" '
            'markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse">'
            f'<path d="M0 0L10 5L0 10L2.5 5Z" fill="{LINE}"/></marker>'
        ),
        "</defs>",
        box(0, 0, WIDTH, diagram.height, "#ffffff", radius=0),
        label(36, 57, diagram.title, 34, weight=700),
    ]

    for link in diagram.links:
        points = link_points(link, cards)
        coordinates = " ".join(f"{x},{y}" for x, y in points)
        dash = ' stroke-dasharray="5 5"' if link.dashed else ""
        parts.append(
            f'<polyline points="{coordinates}" fill="none" stroke="{LINE}" '
            f'stroke-width="2" stroke-linejoin="round" marker-end="url(#arrow)"{dash}/>'
        )

    for card in diagram.cards:
        x, y, w, h = card.bounds
        color, tint = PALETTE[card.tone]
        text_x = x + w // 2
        middle_y = y + h // 2
        title_y = y + (h - 23 - 19 * len(card.lines)) // 2 + 18
        if card.tone == "decision":
            points = f"{text_x},{y} {x + w},{middle_y} {text_x},{y + h} {x},{middle_y}"
            parts.append(f'<polygon points="{points}" fill="{tint}" stroke="{color}"/>')
        else:
            radius = 16 if card.tone == "event" else 4
            parts.append(box(x, y, w, h, tint, color, radius=radius))
        parts.append(label(text_x, title_y, card.title, 19, INK, 700, anchor="middle"))
        for index, line in enumerate(card.lines):
            parts.append(
                label(
                    text_x, title_y + 22 + 19 * index, line, 15, MUTED, anchor="middle"
                )
            )

    for link in diagram.links:
        if link.caption:
            x, y = link.caption_at
            parts.append(label(x, y, link.caption, 13, MUTED, 700, anchor="middle"))

    for x, y, note in diagram.notes:
        parts.append(label(x, y, note, 15, MUTED))

    parts.append("</svg>")
    return "\n".join(parts) + "\n"


def mermaid_text(value):
    return escape(value, quote=True).replace("|", "&#124;")


def render_mermaid(diagram):
    parts = [
        "%% Generated from diagram_specs.py.",
        "%% " + diagram.title,
        "flowchart " + diagram.direction,
    ]
    for card in diagram.cards:
        content = "<br/>".join(mermaid_text(line) for line in (card.title, *card.lines))
        shape = f'{{"{content}"}}' if card.tone == "decision" else f'["{content}"]'
        parts.append(f"    {card.key}{shape}:::{card.tone}")
    for link in diagram.links:
        arrow = "-.->" if link.dashed else "-->"
        if link.caption:
            caption = mermaid_text(link.caption)
            arrow = f'-. "{caption}" .->' if link.dashed else f'-->|"{caption}"|'
        parts.append(f"    {link.source} {arrow} {link.target}")
    for _, _, note in diagram.notes:
        parts.append("    %% " + note)
    uses_decisions = any(card.tone == "decision" for card in diagram.cards)
    for tone, (accent, soft) in PALETTE.items():
        if tone == "decision" and not uses_decisions:
            continue
        parts.append(f"    classDef {tone} fill:{soft},stroke:{accent},color:{INK};")
    return "\n".join(parts) + "\n"


def render(diagram, output, scale, check):
    import cairosvg

    svg = render_svg(diagram)
    outputs = {
        "svg": svg.encode(),
        "mmd": render_mermaid(diagram).encode(),
        "png": cairosvg.svg2png(
            bytestring=svg.encode(),
            output_width=WIDTH * scale,
            output_height=diagram.height * scale,
        ),
    }
    current = True
    for extension, content in outputs.items():
        path = output / f"{diagram.stem}.{extension}"
        if check:
            if not path.exists() or path.read_bytes() != content:
                print(f"Out of date: {path.name}")
                current = False
        else:
            path.write_bytes(content)
    if current:
        print(f"{diagram.stem}: {WIDTH * scale} × {diagram.height * scale} PNG")
    return current


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--only", choices=[diagram.stem for diagram in DIAGRAMS])
    parser.add_argument("--scale", type=int, choices=range(1, 5), default=2)
    parser.add_argument("--output", type=Path, default=Path(__file__).resolve().parent)
    parser.add_argument(
        "--check", action="store_true", help="Compare generated files byte for byte"
    )
    args = parser.parse_args()
    if not args.check:
        args.output.mkdir(parents=True, exist_ok=True)
    try:
        results = [
            render(diagram, args.output, args.scale, args.check)
            for diagram in DIAGRAMS
            if args.only in (None, diagram.stem)
        ]
    except ModuleNotFoundError as error:
        if error.name != "cairosvg":
            raise
        parser.exit(1, "Install CairoSVG with python3 -m pip install CairoSVG.\n")
    return 0 if all(results) else 1


if __name__ == "__main__":
    raise SystemExit(main())
