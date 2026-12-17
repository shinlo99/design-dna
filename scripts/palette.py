#!/usr/bin/env python3
"""Extract a design palette from a reference image (intake mode).

Prints dominant colors with share %, plus role guesses: darkest = bg candidate, most saturated
small-share color = accent candidate, light low-saturation = surface/text candidate.
Eyeballing hex values from a screenshot is unreliable; use this before writing tokens.

usage: python -I palette.py <image> [--k 10] [--json]
"""
import colorsys
import json
import sys

from PIL import Image


def rasterize(src):
    """SVG/HTML -> PNG with headless Chrome or Edge (also usable to screenshot a built page file)."""
    import os
    import shutil
    import subprocess
    import tempfile
    cands = [shutil.which(n) for n in ("chrome", "google-chrome", "chromium", "msedge")] + [
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"]
    exe = next((c for c in cands if c and os.path.exists(c)), None)
    if not exe:
        sys.exit("no Chrome/Edge found to rasterize SVG; export a PNG another way")
    out = os.path.join(tempfile.gettempdir(), "dna-palette.png")
    url = "file:///" + os.path.abspath(src).replace("\\", "/")
    subprocess.run([exe, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                    "--window-size=1600,1000", f"--screenshot={out}", url],
                   check=True, capture_output=True, timeout=60)
    return out


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    path = sys.argv[1]
    k = int(sys.argv[sys.argv.index("--k") + 1]) if "--k" in sys.argv else 10
    if path.lower().endswith((".svg", ".html")):
        path = rasterize(path)
    img = Image.open(path).convert("RGB")
    img.thumbnail((300, 300))
    q = img.quantize(colors=k, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()[: k * 3]
    counts = sorted(q.getcolors(), reverse=True)
    total = sum(c for c, _ in counts)
    rows = []
    for c, idx in counts:
        r, g, b = pal[idx * 3: idx * 3 + 3]
        h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
        rows.append({"hex": f"#{r:02x}{g:02x}{b:02x}", "share": round(100 * c / total, 1),
                     "light": round(l, 2), "sat": round(s, 2), "hue": round(h * 360)})
    roles = {
        "bg": min(rows, key=lambda x: x["light"])["hex"] if rows[0]["light"] < .5 else rows[0]["hex"],
        "accent": max((x for x in rows if x["share"] < 25), key=lambda x: x["sat"] * (0.5 + x["light"]), default=rows[0])["hex"],
        "light": max(rows, key=lambda x: x["light"] - x["sat"] * .5)["hex"],
        "mode": "dark" if sum(x["light"] * x["share"] for x in rows) / 100 < .45 else "light",
    }
    # Accents usually cover <3% of pixels and vanish in global quantization: cluster saturated pixels alone.
    px = img.get_flattened_data() if hasattr(img, "get_flattened_data") else img.getdata()
    vivid = [p for p in px if colorsys.rgb_to_hls(*(v / 255 for v in p))[2] > .55
             and .25 < colorsys.rgb_to_hls(*(v / 255 for v in p))[1] < .8]
    accents = []
    if len(vivid) > 20:
        vi = Image.new("RGB", (len(vivid), 1))
        vi.putdata(vivid)
        vq = vi.quantize(colors=4, method=Image.Quantize.MEDIANCUT)
        vp = vq.getpalette()
        for c, idx in sorted(vq.getcolors(), reverse=True):
            r, g, b = vp[idx * 3: idx * 3 + 3]
            accents.append({"hex": f"#{r:02x}{g:02x}{b:02x}", "share": round(100 * c / total, 2)})
    roles["accent_candidates"] = [a["hex"] for a in accents]
    if "--json" in sys.argv:
        print(json.dumps({"colors": rows, "accents": accents, "roles": roles}, indent=2))
        return
    for x in rows:
        print(f'{x["hex"]}  {x["share"]:5.1f}%  L={x["light"]:.2f} S={x["sat"]:.2f} H={x["hue"]}')
    print("roles:", roles)


if __name__ == "__main__":
    main()
