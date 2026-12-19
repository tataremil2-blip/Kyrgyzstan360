"""Refresh both free guides from the tour catalogue. Run from the repository root.

Requires ReportLab 4 and pypdf 6. Keep the original nine-page city booklet as
the last section in each file, including its source links and map annotations.
"""
import io
import json
import math
from pathlib import Path
from urllib.parse import urlparse

from pypdf import PdfReader, PdfWriter
from pypdf.annotations import Link
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas


def load(path):
    return json.loads(Path("lib", path).read_text(encoding="utf8"))


TOUR = next(t for t in load("trip-pdf/tour-routes.json") if t["id"] == "highland-loop")
DAYS = TOUR["days"]
CAT = load("trip-pdf/catalog.json")
PHOTOS = load("travel/place-photos.json")["files"]
ROADS = load("travel/roads.json")["legs"]
METRICS = load("travel/road-metrics.json")
COMMERCIAL = load("trip-pdf/commercial-roads.json")["legs"]
# First image is also stored in the project at higher resolution.
COVER = 57084346
PHOTOGRAPHS = [149564326, 61917697, 28372706, 153049669, 41078112, 48667105, 97383972, 74267097]
ORIGIN = "https://www.kyrgyzstan360.com"
W, H, LEFT = 480, 736, 30
BODY = W - 2 * LEFT
PAPER, FOREST, PINE = "#FAFBF8", "#193832", "#14594E"
MIST, RULE, MUTED = "#E5EEE9", "#CFDFD7", "#496660"
ORANGE, GOLD, WHITE = "#B65C20", "#F1B381", "#FFFFFF"
pdfmetrics.registerFont(TTFont("Inter", "public/k360-inter.ttf"))


def width(text, size):
    return pdfmetrics.stringWidth(text, "Inter", size)


def wrap(text, size, limit=BODY):
    lines = []
    line = ""
    for word in text.split():
        trial = (line + " " + word).strip()
        if line and width(trial, size) > limit:
            lines.append(line)
            line = word
        else:
            line = trial
    if line:
        lines.append(line)
    for i in range(len(lines)-1, 0, -1):
        rest, _, last = lines[i-1].rpartition(" ")
        proposed = last + " " + lines[i]
        if rest and last.lower() in {"в","и","к","у","с","о","на","по","a","at","to","of","in","on"} and width(proposed, size) <= limit:
            lines[i-1], lines[i] = rest, proposed
    if len(lines) > 1 and width(lines[-1], size) < limit * .25:
        rest, _, last = lines[-2].rpartition(" ")
        if rest and last != "→" and width(last + " " + lines[-1], size) < limit:
            lines[-2], lines[-1] = rest, last + " " + lines[-1]
    return lines


def tr(ru, en):
    return ru if lang == "ru" else en


def rect(x, y, w, h, color, radius=0):
    page.setFillColor(HexColor(color))
    page.roundRect(x, H - y - h, w, h, radius, stroke=0, fill=1)


def line(x, y, x2, y2, color=RULE, weight=1):
    page.setStrokeColor(HexColor(color))
    page.setLineWidth(weight)
    page.line(x, H-y, x2, H-y2)


def text(x, baseline, s, size, color=FOREST, weight=0, align="left"):
    w = width(s, size)
    x -= w * {"left": 0, "center": .5, "right": 1}[align]
    assert x >= 0 and x+w <= W and 0 < baseline < H, (x, baseline, s)
    page.saveState()
    page.setFillColor(HexColor(color))
    t = page.beginText(x, H-baseline)
    t.setFont("Inter", size)
    if weight:
        page.setStrokeColor(HexColor(color))
        page.setLineWidth(size * .013 * weight)
        page.setLineJoin(1)
        t.setTextRenderMode(2)
    t.textOut(s)
    page.drawText(t)
    page.restoreState()
    return w


def paragraph(x, y, s, size=16, leading=22, limit=BODY, color=FOREST, weight=0):
    for row in wrap(s, size, limit):
        assert width(row, size) <= limit, row
        text(x, y+size, row, size, color, weight)
        y += leading
    return y


def link(target, x, y, w, h):
    bounds = (x, H-y-h, x+w, H-y)
    if target.startswith("#"):
        page.linkRect("", target[1:], bounds, relative=0, thickness=0)
    else:
        page.linkURL(target, bounds, relative=0, thickness=0)


def button(x, y, label, target, w=BODY, color=PINE):
    assert width(label, 15) <= w - 25, label
    rect(x, y, w, 44, color, 10)
    text(x+w/2, y+27, label, 15, WHITE, 2, "center")
    link(target, x, y, w, 44)


def photo(fid, x, y, w, h, center=.5):
    path = "public/winter/kel-suu/kel-suu-september.jpg" if fid == COVER else f"public/map-photos/{fid}.jpg"
    iw, ih = ImageReader(path).getSize()
    scale = max(w / iw, h / ih)
    page.saveState()
    mask = page.beginPath()
    mask.rect(x, H-y-h, w, h)
    page.clipPath(mask, stroke=0)
    page.drawImage(path, x+(w-iw*scale)/2, H-y-h+(h-ih*scale)*(1-center), iw*scale, ih*scale)
    page.restoreState()


def logo():
    # Geometry and colours from the public SiteMark.
    page.saveState()
    page.translate(LEFT, H-37)
    page.scale(.74, .74)
    page.setFillColor(HexColor("#DF914F"))
    page.circle(30, 24, 6, stroke=0, fill=1)
    for color, coords in (
        ("#31776B", [(0, 28), (15, 3), (29, 28)]),
        ("#9CCAB2", [(15, 28), (27, 11), (40, 28)]),
        (WHITE, [(9, 13), (15, 3), (21, 14), (15, 10)]),
    ):
        p = page.beginPath()
        p.moveTo(coords[0][0], 32-coords[0][1])
        for a, b in coords[1:]:
            p.lineTo(a, 32-b)
        p.close()
        page.setFillColor(HexColor(color))
        page.drawPath(p, stroke=0, fill=1)
    page.restoreState()
    w = text(65, 31, "Kyrgyzstan", 17, FOREST, 3)
    text(65+w, 31, "360", 17, PINE, 3)
    link(base, LEFT, 10, 158, 30)


def header(section, bookmark, title):
    page.bookmarkPage(bookmark)
    page.addOutlineEntry(title, bookmark)
    rect(0, 0, W, H, PAPER)
    logo()
    text(W-LEFT, 30, section, 11.5, MUTED, 1.5, "right")


def footer():
    line(LEFT, H-48, W-LEFT, H-48)
    text(LEFT, H-20, tr("Карта и дни", "Route overview") + "  ↑", 12, PINE, 2)
    link("#map", LEFT-5, H-42, 130, 39)
    text(W-LEFT, H-20, f'{page.getPageNumber():02d}', 12, MUTED, 2, "right")
    page.showPage()


def cover():
    header(tr("БЕСПЛАТНЫЙ МИНИ-ГИД", "FREE MINI-GUIDE"), "start", TOUR["title"][lang])
    photo(COVER, 0, 49, W, 338)
    rect(0, 387, W, H-387, FOREST)
    text(LEFT, 424, tr("МАРШРУТ ЭМИЛЯ ЗАКИРОВА", "A ROUTE BY EMIL ZAKIROV"), 12.5, GOLD, 2)
    text(LEFT, 481, tr("Кыргызстан", "Kyrgyzstan"), 49, WHITE, 3)
    text(LEFT, 535, tr("за 8 дней", "in 8 days"), 49, WHITE, 3)
    paragraph(LEFT, 557, tr(
        "На 4×4 из Бишкека к Сон-Кулю и Кёль-Суу. Обратно вдоль берега Иссык-Куля.",
        "A 4×4 journey from Bishkek to Song-Kul and Kel-Suu, returning along the shores of Issyk-Kul."),
        17, 24, BODY, MIST)
    line(LEFT, 631, W-LEFT, 631, "#496960")
    for y, title, anchor in [
        (665, tr("Карта и маршрут по дням", "Map and daily itinerary"), "#map"),
        (706, tr("Два дня в Бишкеке и Ала-Арче", "Two days in Bishkek and Ala-Archa"), "#city"),
    ]:
        text(LEFT, y, title, 16, WHITE, 1.6)
        text(W-LEFT, y, "→", 21, GOLD, 2, "right")
        if anchor != "#city":
            link(anchor, LEFT, y-23, BODY, 36)
    page.showPage()

def daily_legs(day):
    for a, b in zip(day["ids"], day["ids"][1:]):
        # The network joins Kadji-Sai and Karakol via the Skazka access road.
        if (a, b) == ("kadji-sai", "karakol"):
            yield a, "skazka-canyon"
            yield "skazka-canyon", b
        else:
            yield a, b


def meters(day):
    return sum((METRICS.get(a+"/"+b) or METRICS[b+"/"+a])[0] for a, b in daily_legs(day))


def road(a, b):
    for key, reverse in [(a+"/"+b, False), (b+"/"+a, True)]:
        coords = ROADS.get(key) or COMMERCIAL.get(key, {}).get("coords")
        if coords:
            return list(reversed(coords)) if reverse else coords
    raise ValueError(f"Missing road: {a}/{b}")


def map_page():
    header(tr("ПЕРЕД ВЫЕЗДОМ", "BEFORE YOU GO")+"  →", "map", tr("Карта", "Map"))
    link("#plan", W-LEFT-154, 11, 154, 30)
    assert all(round(meters(d)/1000) == d["km"] for d in DAYS)
    distance = round(sum(meters(d) for d in DAYS)/1000)
    km = tr("км", "km")
    text(LEFT, 83, tr("Кольцо из Бишкека", "A loop from Bishkek"), 28, FOREST, 2.7)
    text(W-LEFT, 81, f"≈ {distance:,} {km}".replace(",",tr(" ",",")), 15, PINE, 2, "right")

    def project(lng, lat):
        return (233 + (lng-76.55)*79, 237 - (lat-41.8)*106)
    def path(coords):
        p = page.beginPath()
        previous = None
        for pair in coords:
            x, y = project(*pair)
            if previous is None:
                p.moveTo(x, H-y)
            elif math.dist(previous, (x,y)) < .45:
                continue
            else:
                p.lineTo(x, H-y)
            previous = (x, y)
        return p

    rect(0, 103, W, 282, "#D2E6E2")
    page.saveState()
    mask = page.beginPath()
    mask.rect(0, H-385, W, 282)
    page.clipPath(mask, stroke=0)
    page.setLineJoin(1)
    page.setLineCap(1)
    for region in CAT["regions"]:
        page.setFillColor(HexColor("#EEF3E8"))
        page.setStrokeColor(HexColor("#BBD1C6"))
        page.setLineWidth(.7)
        page.drawPath(path(region), stroke=1, fill=1)
    segments = [path(road(a,b)) for d in DAYS for a,b in daily_legs(d)]
    for color, thickness in [(WHITE, 4.4), (PINE, 2.25)]:
        page.setStrokeColor(HexColor(color))
        page.setLineWidth(thickness)
        for segment in segments:
            page.drawPath(segment, stroke=1, fill=0)
    page.restoreState()
    text(294, 175, tr("Иссык-Куль", "Issyk-Kul"), 10, "#337881", 1, "center")
    for index, ((name, english, dx, dy), day) in enumerate(zip(PLACES, DAYS), 1):
        pt = CAT["points"][day["ids"][-1]]
        x, y = project(pt["lng"], pt["lat"])
        if day["ids"][-1] == "kel-suu":
            # Overnight is at the road approach in Kok-Kiya, before the walk to the lake.
            x, y = project(*road("tashrabat", "kel-suu")[-1])
        page.setStrokeColor(HexColor(WHITE))
        page.setFillColor(HexColor(ORANGE))
        page.setLineWidth(1.25)
        page.circle(x, H-y, 8.5, stroke=1, fill=1)
        text(x, y+3.65, str(index), 10.5, WHITE, 2.5, "center")
        label = tr(name, english)
        size = 11.5
        w = width(label, size)
        tx, ty = x+dx-w/2, y+dy
        rect(tx-3, ty-11, w+6, 16, PAPER, 3)
        text(tx, ty+1, label, size, FOREST, 2)
        link(f"#day{index}", x-10, y-10, 20, 20)
    text(LEFT, 378, "© OpenStreetMap contributors  /  ODbL  ·  OSRM", 9, MUTED)
    link("https://www.openstreetmap.org/copyright", LEFT, 364, 240, 20)
    text(W-LEFT, 378, tr("Схема поездки", "Trip overview"), 9, MUTED, 1, "right")
    text(LEFT, 411, tr("Выберите день", "Choose a day"), 14, MUTED, 2)
    text(W-LEFT, 411, tr("На машине", "By road"), 12, MUTED, 1, "right")
    for index, (day, (name, english, *_)) in enumerate(zip(DAYS, PLACES),1):
        y = 438 + (index-1)*27
        a = tr(*PLACES[index-2][:2])
        b = tr(name, english)
        text(LEFT, y, f"{index:02d}", 13, ORANGE, 2)
        text(LEFT+35, y, a+"  →  "+b, 14, FOREST, 1.5)
        text(W-LEFT, y, f'{day["km"]} {km}', 13.5, MUTED, 1, "right")
        line(LEFT, y+7, W-LEFT, y+7)
        link(f"#day{index}", LEFT, y-18, BODY, 26)
    button(LEFT, 652, tr("Открыть маршрут в KyrgyzMap", "Open in KyrgyzMap")+"  ↗", map_url)
    text(W/2, 719, tr("Пробег ориентировочный. Схема не заменяет навигатор.",
                     "Road distances are approximate. Use a navigator while driving."), 11, MUTED, 0, "center")
    page.showPage()


PLACES = [
    ("Чон-Кемин", "Chon-Kemin", 0, -15),
    ("Сон-Куль", "Song-Kul", -41, 3),
    ("Таш-Рабат", "Tash Rabat", -45, 4),
    ("Кок-Кия", "Kok-Kiya", 42, 3),
    ("Нарын", "Naryn", 0, -15),
    ("Каджи-Сай", "Kaji-Sai", 36, 21),
    ("Каракол", "Karakol", 42, 1),
    ("Бишкек", "Bishkek", 0, 23),
]

def day_page(index, day):
    title = day["title"][lang]
    desc = day["description"][lang]
    accommodation = day["overnight"][lang]
    booking = day["booking"]
    day_label = tr("День", "Day") + f" {index}"
    caption = ("Чон-Кемин", "Сон-Куль", "Таш-Рабат", "Кёль-Суу", "Нарын", "Каджи-Сай", "Алтын-Арашан", "Иссык-Куль") if lang == "ru" else (
        "Chon-Kemin", "Song-Kul", "Tash Rabat", "Kel-Suu", "Naryn", "Kaji-Sai", "Altyn Arashan", "Issyk-Kul")
    header(caption[index-1].upper(), f"day{index}", f"{day_label}   {title}")
    link("#credits", W-LEFT-155, 11, 155, 30)
    # Keep the short field notes independent of hotel availability.
    tips = [
        tr("До выезда сохраните адрес гостевого дома и договоритесь с хозяевами о времени ужина.",
           "Save the guesthouse address before you leave and agree on a time for dinner with your hosts."),
        tr("У озера несколько юрточных лагерей. Попросите хозяев прислать точку на карте, пока вы ещё в Кочкоре.",
           "Several camps share the lakeshore. Ask your hosts to send a map pin while you’re still in Kochkor."),
        tr("Расспросите хозяев о дороге через перевал. Договоритесь о ночлеге у караван-сарая до выезда.",
           "Ask your hosts about the last vehicles to cross the pass. Confirm your stay near the caravanserai before leaving."),
        tr("В 2026-2027 годах оформление пропуска через Эмиля стоит 40 € с человека. Сумму в сомах и условия согласуйте до заказа.",
           "Emil charges €40 per person to arrange the permit in 2026-2027. Confirm the fee in KGS and what it covers before booking."),
        tr("Пешком до озера и обратно около 10 км. Только на дорогу до Нарына по расчёту карты уйдёт больше семи часов. Добавьте время на остановки.",
           "The walk is about 10 km round trip. The mapped drive to Naryn alone takes over seven hours. Leave extra time for stops."),
        TOUR["notes"][0][lang],
        TOUR["notes"][1][lang],
        tr("Если улетаете в тот же день, заранее обсудите с Эмилем время выезда из Каракола и дорогу из Бишкека в аэропорт.",
           "Flying out the same day? Ask Emil when to leave Karakol and how much time to allow from Bishkek to the airport."),
    ]
    tip = tips[index-1]
    size = 25
    while len(wrap(title, size)) > 2:
        size -= .5
    body, note = 16.5, 14.5
    while True:
        title_h = len(wrap(title, size)) * 31
        copy_h = len(wrap(desc, body)) * (body + 6)
        tip_h = len(wrap(tip, note, BODY-19)) * (note + 5)
        h = 476 - title_h - copy_h - tip_h
        if h >= 152:
            break
        body -= .25
        note -= .15
        assert body >= 14 and note >= 13, title
    h = min(h, 282)
    photo(PHOTOGRAPHS[index-1], 0, 49, W, h, [0.61,.53,.58,.59,.47,.52,.53,.54][index-1])
    y = 49 + h
    rect(0, y, W, 38, FOREST)
    text(LEFT, y+24, tr("ДЕНЬ", "DAY")+f"   {index:02d} / 08", 13, WHITE, 2)
    distance = str(day["km"]) + tr(" км на машине", " km by road")
    text(W-LEFT, y+24, distance, 13, WHITE, 1.5, "right")
    y = paragraph(LEFT, y+54, title, size, 31, BODY, FOREST, 2.6)
    y = paragraph(LEFT, y+12, desc, body, body+6)
    y += 18
    line(LEFT+1, y+2, LEFT+1, y+tip_h-1, ORANGE, 2.4)
    y = paragraph(LEFT+19, y, tip, note, note+5, BODY-19, MUTED, .5)
    assert y < 624, (index, title, y)
    if booking:
        assert urlparse(booking).netloc == "www.booking.com"
        text(LEFT, 642, tr("НОЧЁВКА", "OVERNIGHT"), 11, MUTED, 1.5)
        text(LEFT, 666, accommodation, 16, PINE, 2.5)
        button(279, 627, "Booking.com  ↗", booking, 171)
    else:
        text(LEFT, 654, accommodation, 16, PINE, 2.5)
        button(253, 627, tr("Программа тура", "Tour details")+"  ↗", tour_url, 197)
    footer()


def planning():
    header(tr("←  К КАРТЕ", "←  MAP"), "plan", tr("Подготовка", "Planning"))
    link("#map", W-LEFT-108, 11, 108, 30)
    text(LEFT, 88, tr("Что решить заранее", "Planning your trip"), 29, FOREST, 2.6)
    entries = [
        (tr("Пропуск в Кок-Кию", "Permit for Kok-Kiya"),
         tr("Напишите Эмилю минимум за две недели. В 2026-2027 годах оформление через него стоит 40 € на человека. Уточните, входит ли услуга в смету поездки.",
            "Contact Emil at least two weeks in advance. In 2026-2027 he charges €40 per person to arrange the permit. Ask if this is included in your trip estimate.")),
        (tr("Грунтовка и асфальт", "Unpaved and paved roads"), TOUR["notes"][0][lang]),
        (tr("Семь ночей в пути", "Seven nights on the road"),
         tr("Ссылки Booking.com открывают поиск по месту ночёвки. Выберите даты и проверьте расположение жилья. Если лагерь не указан на сайте, договоритесь о юрте напрямую с хозяевами.",
            "Each Booking.com link opens a search near your overnight stop. Select your dates and check the location. If your camp isn’t listed, contact the hosts directly.")),
        (tr("Если хотите идти пешком", "If you want to hike"), TOUR["notes"][1][lang]),
    ]
    y = 114
    for title, desc in entries:
        text(LEFT, y+16, title, 17, PINE, 2.5)
        y = paragraph(LEFT, y+24, desc, 15, 20) + 20
    assert y < 577, y
    rect(0, 572, W, 164, FOREST)
    paragraph(LEFT, 594, tr("Сообщите Эмилю даты поездки и число участников. Он рассчитает стоимость поездки для вашей группы.",
       "Send Emil your dates and group size. He’ll put together a trip estimate for you."), 16, 22, BODY, WHITE)
    button(LEFT, 671, "travel@kyrgyzstan360.com  ↗", "mailto:travel@kyrgyzstan360.com", BODY, ORANGE)
    page.showPage()


def credits():
    header(tr("ФОТОГРАФИИ", "PHOTOGRAPHS"), "credits", tr("Авторы", "Photo credits"))
    text(LEFT, 88, tr("По пути", "Along the way"), 29, FOREST, 2.6)
    paragraph(LEFT, 104, tr("Снимки с Wikimedia Commons кадрированы. Нажмите на имя автора, чтобы открыть оригинал, или на лицензию, чтобы прочитать условия.",
        "Photographs from Wikimedia Commons are cropped to fit. Tap a credit for the original photograph or the licence for its terms."), 14, 19, BODY, MUTED)
    for i, fid in enumerate([COVER] + PHOTOGRAPHS):
        _, _, author, license_name, license_url, _ = PHOTOS[str(fid)]
        y = 180 + 54*i
        photo(fid, LEFT, y, 64, 43)
        loc = tr("Обложка", "Cover") if not i else tr("День ", "Day ")+str(i)
        text(107, y+14, loc, 11, MUTED, 1)
        text(107, y+34, author+" ↗", 13, PINE, 1.6)
        link(f"https://commons.wikimedia.org/wiki/Special:Redirect/page/{fid}", LEFT, y, 295, 44)
        text(W-LEFT, y+26, license_name+" ↗", 12, PINE, 1.5, "right")
        link(license_url, W-LEFT-111, y, 111, 43)
    footer()

def edition(locale):
    global lang, base, map_url, tour_url, page
    lang = locale
    base = ORIGIN + "/" + lang
    map_url = base + "/map?tour=" + TOUR["id"]
    tour_url = base + "/tours/" + TOUR["id"]
    path = Path("lib/email-leads", "Kyrgyzstan360-Mini-Guide-" + lang.upper() + ".pdf")
    previous = PdfReader(io.BytesIO(path.read_bytes()))
    first = len(previous.pages)-9
    assert first in (0,12) and tr("Бишкек", "Bishkek") in previous.pages[first].extract_text()
    memory = io.BytesIO()
    page = Canvas(memory, (W,H), pageCompression=1, invariant=1)
    cover()
    map_page()
    for index, day in enumerate(DAYS, 1):
        day_page(index, day)
    planning()
    credits()
    page.save()

    writer = PdfWriter()
    writer.append(PdfReader(memory))
    city = len(writer.pages)
    assert city == 12
    writer.append(previous, pages=(first, first+9), import_outline=False)
    writer.add_outline_item(tr("Бишкек и Ала-Арча", "Bishkek and Ala-Archa"), city)
    writer.add_annotation(page_number=0, annotation=Link(
        rect=(LEFT, H-719, W-LEFT, H-682), target_page_index=city))
    writer.add_metadata({
        "/Title": tr("Кыргызстан за 8 дней", "Kyrgyzstan in 8 days") + " | Kyrgyzstan360",
        "/Author": "Kyrgyzstan360",
        "/Subject": TOUR["title"][lang],
    })
    output = io.BytesIO()
    writer.write(output)
    result = PdfReader(output)
    assert len(result.pages) == city + 9
    return path, output.getvalue()


if __name__ == "__main__":
    guides = [edition(locale) for locale in ("ru", "en")]
    for file, content in guides:
        file.write_bytes(content)
