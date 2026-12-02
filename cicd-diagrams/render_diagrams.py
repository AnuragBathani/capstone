#!/usr/bin/env python3
"""Render the Mermaid diagram pack with its shared theme and PNG titles."""

import argparse
import json
import shutil
import subprocess
import sys
import tempfile
from dataclasses import dataclass
from pathlib import Path

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError as exc:
    raise SystemExit("Pillow is required: python3 -m pip install Pillow") from exc


@dataclass(frozen=True)
class Diagram:
    stem: str
    title: str
    accent: str
    scale: int = 2


DIAGRAMS = (
    Diagram("01-master-architecture", "Master CI/CD Architecture", "#4F46E5", scale=4),
    Diagram("02-ci-and-secops", "CI and SecOps Pipeline", "#0F9F8F"),
    Diagram("03-build-release-deploy", "Build, Release and Deployment", "#4F46E5"),
    Diagram("04-terraform", "Terraform Infrastructure Pipeline", "#9333EA"),
    Diagram("05-ai-investigator", "AI Failure Investigator", "#DB2777"),
)

WHITE = "#FFFFFF"
TITLE_COLOR = "#0F172A"
EYEBROW_COLOR = "#64748B"


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    """Load a dependable local font without requiring network assets."""
    name = "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
    candidates = (
        Path("/usr/share/fonts/truetype/dejavu") / name,
        Path("/usr/share/fonts/dejavu") / name,
    )
    for candidate in candidates:
        if candidate.exists():
            return ImageFont.truetype(str(candidate), size=size)
    return ImageFont.truetype(name, size=size)


def add_title(image_path: Path, diagram: Diagram, scale: int) -> None:
    """Add a white header with a top-left title and a small accent rule."""
    with Image.open(image_path) as source:
        diagram_image = source.convert("RGB")

    header_height = 76 * scale
    margin_x = 28 * scale
    output = Image.new(
        "RGB",
        (diagram_image.width, diagram_image.height + header_height),
        WHITE,
    )
    output.paste(diagram_image, (0, header_height))
    draw = ImageDraw.Draw(output)

    eyebrow_font = font(10 * scale, bold=True)
    title_font = font(25 * scale, bold=True)
    draw.text(
        (margin_x, 10 * scale),
        "CAPSTONE  /  GITHUB ACTIONS",
        font=eyebrow_font,
        fill=EYEBROW_COLOR,
    )
    draw.text(
        (margin_x, 27 * scale),
        diagram.title,
        font=title_font,
        fill=TITLE_COLOR,
    )

    # A short accent line adds identity without introducing a background banner.
    draw.rounded_rectangle(
        (
            margin_x,
            62 * scale,
            margin_x + 72 * scale,
            66 * scale,
        ),
        radius=2 * scale,
        fill=diagram.accent,
    )
    output.save(image_path, format="PNG", optimize=True)


def render(diagram: Diagram, directory: Path, scale_override: int | None) -> None:
    """Render one Mermaid source and decorate the resulting PNG."""
    scale = scale_override or diagram.scale
    source = directory / f"{diagram.stem}.mmd"
    destination = directory / f"{diagram.stem}.png"
    theme = directory / "theme.css"

    with tempfile.TemporaryDirectory(prefix="capstone-diagrams-") as temp_dir:
        temp = Path(temp_dir)
        puppeteer_config = temp / "puppeteer.json"
        puppeteer_config.write_text(
            json.dumps({"args": ["--no-sandbox", "--disable-setuid-sandbox"]})
        )
        command = (
            "npx",
            "-y",
            "@mermaid-js/mermaid-cli@11.12.0",
            "-p",
            str(puppeteer_config),
            "-C",
            str(theme),
            "-i",
            str(source),
            "-o",
            str(destination),
            "-b",
            "white",
            "-s",
            str(scale),
        )
        subprocess.run(command, cwd=directory.parent, check=True)

    add_title(destination, diagram, scale)
    with Image.open(destination) as result:
        width, height = result.size
        result.verify()
    print(f"\033[32m✓\033[0m {destination.name}: {width}x{height}")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--only",
        choices=[diagram.stem for diagram in DIAGRAMS],
        help="Render only the selected diagram stem",
    )
    parser.add_argument(
        "--scale",
        type=int,
        choices=range(1, 5),
        metavar="1-4",
        help="Override the default render scale (1-4)",
    )
    args = parser.parse_args()

    if shutil.which("npx") is None:
        print("\033[31mError: npx is required.\033[0m", file=sys.stderr)
        return 1

    directory = Path(__file__).resolve().parent
    selected = [d for d in DIAGRAMS if args.only in (None, d.stem)]
    try:
        for diagram in selected:
            render(diagram, directory, args.scale)
    except subprocess.CalledProcessError as exc:
        print(f"\033[31mMermaid rendering failed: {exc}\033[0m", file=sys.stderr)
        return exc.returncode or 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
