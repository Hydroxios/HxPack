"""Draw five hand-authored 16x16 Omniversal Compass sprite proposals."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont


OUT = Path(__file__).resolve().parent

INK = "#10111f"
SHADOW = "#25213d"
GOLD_DARK = "#8d562f"
GOLD = "#dcaa52"
GOLD_LIGHT = "#ffe29a"
PURPLE_DARK = "#39205e"
PURPLE = "#864fc2"
PINK = "#d680e5"
CYAN_DARK = "#247c99"
CYAN = "#5ad7df"
WHITE = "#ecfbef"
RED = "#db5762"


def canvas():
    im = Image.new("RGBA", (16, 16), (0, 0, 0, 0))
    return im, ImageDraw.Draw(im)


def poly(d, points, fill):
    d.polygon(points, fill=fill)


def pixel(d, xy, fill):
    d.point(xy, fill=fill)


def rose_des_mondes():
    im, d = canvas()
    poly(d, [(5, 1), (10, 1), (14, 5), (14, 10), (10, 14), (5, 14), (1, 10), (1, 5)], INK)
    poly(d, [(5, 2), (10, 2), (13, 5), (13, 10), (10, 13), (5, 13), (2, 10), (2, 5)], GOLD_DARK)
    poly(d, [(5, 3), (10, 3), (12, 5), (12, 10), (10, 12), (5, 12), (3, 10), (3, 5)], GOLD_LIGHT)
    poly(d, [(5, 4), (10, 4), (11, 5), (11, 10), (10, 11), (5, 11), (4, 10), (4, 5)], PURPLE_DARK)
    d.line([(4, 7), (11, 7)], fill=PURPLE)
    d.line([(7, 4), (7, 11)], fill=PURPLE)
    poly(d, [(7, 1), (9, 7), (7, 7)], CYAN_DARK)
    poly(d, [(7, 1), (7, 7), (6, 7)], CYAN)
    poly(d, [(8, 14), (6, 8), (8, 8)], RED)
    poly(d, [(8, 14), (8, 8), (9, 8)], GOLD)
    poly(d, [(1, 8), (6, 6), (6, 9)], GOLD)
    poly(d, [(14, 7), (9, 9), (9, 6)], GOLD_LIGHT)
    d.rectangle((6, 6, 9, 9), fill=INK)
    d.rectangle((7, 7, 8, 8), fill=PINK)
    pixel(d, (7, 7), WHITE)
    return im


def astrolabe_fracture():
    im, d = canvas()
    # Two deliberately broken orbits around a tiny star.
    d.line([(3, 4), (5, 2), (10, 2), (13, 5)], fill=INK, width=3)
    d.line([(2, 6), (2, 10), (5, 13), (10, 13)], fill=INK, width=3)
    d.line([(13, 7), (13, 10), (11, 12)], fill=INK, width=3)
    d.line([(3, 4), (5, 2), (10, 2), (13, 5)], fill=GOLD, width=1)
    d.line([(2, 6), (2, 10), (5, 13), (10, 13)], fill=GOLD_LIGHT, width=1)
    d.line([(13, 7), (13, 10), (11, 12)], fill=GOLD_DARK, width=1)
    d.line([(5, 4), (10, 10)], fill=CYAN_DARK, width=2)
    d.line([(5, 4), (10, 10)], fill=CYAN, width=1)
    d.line([(11, 4), (5, 11)], fill=PURPLE, width=2)
    d.line([(11, 4), (5, 11)], fill=PINK, width=1)
    poly(d, [(7, 5), (8, 7), (10, 8), (8, 9), (7, 11), (6, 9), (4, 8), (6, 7)], INK)
    poly(d, [(7, 5), (8, 7), (10, 8), (8, 9), (7, 11), (6, 9), (4, 8), (6, 7)], CYAN)
    pixel(d, (7, 7), WHITE)
    for xy, color in [((2, 4), GOLD_LIGHT), ((13, 6), PINK), ((11, 13), CYAN), ((4, 12), GOLD)]:
        pixel(d, xy, color)
    return im


def oeil_universarium():
    im, d = canvas()
    poly(d, [(8, 1), (14, 7), (14, 9), (8, 15), (1, 9), (1, 7)], INK)
    poly(d, [(8, 2), (13, 7), (13, 9), (8, 14), (2, 9), (2, 7)], GOLD_DARK)
    poly(d, [(8, 3), (12, 7), (12, 9), (8, 13), (3, 9), (3, 7)], GOLD_LIGHT)
    poly(d, [(2, 8), (5, 5), (10, 5), (13, 8), (10, 11), (5, 11)], INK)
    poly(d, [(3, 8), (6, 6), (9, 6), (12, 8), (9, 10), (6, 10)], PURPLE)
    d.ellipse((5, 5, 10, 10), fill=PURPLE_DARK)
    d.ellipse((6, 6, 9, 9), fill=CYAN)
    d.rectangle((7, 6, 8, 9), fill=INK)
    pixel(d, (7, 6), WHITE)
    pixel(d, (8, 12), PINK)
    pixel(d, (8, 3), WHITE)
    return im


def aiguille_impossible():
    im, d = canvas()
    # Three offset directions converge on one black pivot.
    poly(d, [(8, 0), (11, 8), (8, 7), (5, 8)], INK)
    poly(d, [(8, 1), (9, 7), (8, 6), (6, 7)], WHITE)
    poly(d, [(8, 1), (8, 6), (6, 7)], CYAN)
    poly(d, [(15, 11), (8, 11), (10, 8)], INK)
    poly(d, [(14, 10), (9, 10), (10, 8)], PINK)
    poly(d, [(1, 12), (6, 7), (7, 10)], INK)
    poly(d, [(2, 11), (6, 8), (6, 10)], CYAN)
    poly(d, [(8, 15), (5, 9), (8, 10), (11, 9)], INK)
    poly(d, [(8, 14), (7, 10), (8, 10)], GOLD_DARK)
    poly(d, [(8, 14), (8, 10), (9, 10)], RED)
    d.rectangle((6, 7, 9, 10), fill=INK)
    d.rectangle((7, 8, 8, 9), fill=GOLD_LIGHT)
    pixel(d, (7, 8), WHITE)
    return im


def portail_de_poche():
    im, d = canvas()
    poly(d, [(5, 0), (10, 0), (15, 5), (15, 10), (10, 15), (5, 15), (0, 10), (0, 5)], INK)
    poly(d, [(5, 1), (10, 1), (14, 5), (14, 10), (10, 14), (5, 14), (1, 10), (1, 5)], GOLD_DARK)
    poly(d, [(5, 2), (10, 2), (13, 5), (13, 10), (10, 13), (5, 13), (2, 10), (2, 5)], GOLD_LIGHT)
    poly(d, [(5, 3), (10, 3), (12, 5), (12, 10), (10, 12), (5, 12), (3, 10), (3, 5)], PURPLE_DARK)
    poly(d, [(6, 4), (10, 4), (11, 6), (10, 10), (6, 11), (4, 9), (4, 6)], PURPLE)
    d.line([(5, 10), (6, 6), (9, 5), (11, 7)], fill=CYAN_DARK)
    d.line([(6, 10), (8, 8), (10, 6)], fill=CYAN)
    for xy in [(5, 5), (9, 4), (10, 10), (4, 8)]:
        pixel(d, xy, WHITE)
    poly(d, [(11, 3), (8, 8), (7, 7)], RED)
    poly(d, [(4, 12), (8, 8), (9, 9)], GOLD_LIGHT)
    d.rectangle((7, 7, 8, 8), fill=INK)
    pixel(d, (8, 7), GOLD_LIGHT)
    return im


SPRITES = [
    ("01_rose_des_mondes", rose_des_mondes),
    ("02_astrolabe_fracture", astrolabe_fracture),
    ("03_oeil_universarium", oeil_universarium),
    ("04_aiguille_impossible", aiguille_impossible),
    ("05_portail_de_poche", portail_de_poche),
]


def main():
    sprites = []
    for name, make in SPRITES:
        im = make()
        im.save(OUT / f"{name}.png")
        sprites.append((name, im))

    scale = 10
    tile_w = 180
    sheet = Image.new("RGB", (tile_w * 5, 215), "#171827")
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.load_default()
    for index, (name, im) in enumerate(sprites):
        x = index * tile_w
        draw.rectangle((x + 9, 8, x + 171, 171), fill="#2b2d41")
        large = im.resize((16 * scale, 16 * scale), Image.Resampling.NEAREST)
        sheet.paste(large, (x + 10, 10), large)
        label = name.split("_", 1)[1].replace("_", " ")
        draw.text((x + 12, 181), f"{index + 1}. {label}", font=font, fill="#f0ead9")
    sheet.save(OUT / "comparaison.png")


if __name__ == "__main__":
    main()
