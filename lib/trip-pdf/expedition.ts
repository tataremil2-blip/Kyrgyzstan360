import { readFile } from "node:fs/promises";
import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, PDFPage, PDFString, rgb } from "pdf-lib";
import { expeditionDays, expeditionStages, type ExpeditionDay } from "../central-asia-days";
import asiaRoute from "../central-asia-route.json";
import { kyrgyzstanDays, kyrgyzstanStages } from "../kyrgyzstan-12-days";
import kyrgyzstanRoute from "../kyrgyzstan-12-route.json";
import type { Expedition, ExpeditionNote } from "../travel/expedition-materials";

const ink = rgb(.098,.22,.196), pine = rgb(.08,.35,.31), muted = rgb(.286,.4,.376);
const orange = rgb(.714,.36,.125), paper = rgb(.98,.984,.973), mist = rgb(.898,.933,.914);

// Balance neighbouring pages without separating a day's practical notes from its itinerary.
function paginate(heights: number[], capacity: number) {
  const breaks: number[] = [], costs = Array(heights.length + 1).fill(Infinity);
  costs[heights.length] = 0;
  for (let i = heights.length - 1; i >= 0; i--) {
    let free = capacity;
    for (let j = i; j < heights.length; j++) {
      free -= heights[j];
      if (free < 0) break;
      const cost = free ** 2 + costs[j + 1];
      if (cost < costs[i]) {
        costs[i] = cost;
        breaks[i] = j + 1;
      }
    }
  }
  if (!Number.isFinite(costs[0])) throw Error("Expedition day exceeds page height");
  return breaks;
}

// The caller supplies only the notes authorised for this download.
export async function renderExpedition(
  lang: "ru" | "en",
  notes: readonly ExpeditionNote[],
  journey: Expedition = "25-days-central-asia",
): Promise<Uint8Array> {
  const ru = lang === "ru";
  const kg = journey === "12-days-kyrgyzstan";
  const program: readonly ExpeditionDay[] = kg ? kyrgyzstanDays : expeditionDays;
  const stages = kg ? kyrgyzstanStages : expeditionStages;
  const title = kg ? (ru ? "12 дней по Кыргызстану" : "12 days in Kyrgyzstan") :
    (ru ? "25 дней по Центральной Азии" : "25 days across Central Asia");
  const subtitle = kg ? (ru ? "Ош → Бишкек" : "Osh → Bishkek") :
    (ru ? "Узбекистан   ·   Таджикистан   ·   Кыргызстан   ·   Казахстан" :
      "Uzbekistan   ·   Tajikistan   ·   Kyrgyzstan   ·   Kazakhstan");
  const summary = kg ? (ru ? "Около 3 000 км" : "About 3,000 km") :
    (ru ? "8 октября — 2 ноября 2026" : "8 October – 2 November 2026");
  const pdf = await PDFDocument.create();
  pdf.setTitle(title);
  pdf.setAuthor("Kyrgyzstan360");
  pdf.setLanguage(lang);
  pdf.registerFontkit(fontkit);
  const font = await pdf.embedFont(await readFile(process.cwd() + "/lib/trip-pdf/k360-inter.ttf"));
  const width = (s: string, size: number) => font.widthOfTextAtSize(s, size);
  const fit = (s: string, size: number, available: number) => Math.min(size, available / width(s, 1));
  function wrap(value: string, size: number, limit: number) {
    const lines: string[] = [];
    const space = width(" ", size);
    let line = "", length = 0;
    for (const word of value.split(/\s+/)) {
      const wordWidth = width(word, size);
      if (line && length + space + wordWidth > limit) {
        lines.push(line);
        line = "";
        length = 0;
      }
      length += wordWidth + (line ? space : 0);
      line = line ? line + " " + word : word;
    }
    if (line) lines.push(line);
    return lines;
  }
  const newPage = () => {
    const sheet = pdf.addPage([595, 842]);
    sheet.drawRectangle({ x: 0, y: 0, width: 595, height: 842, color: paper });
    return sheet;
  };
  const cover = newPage();
  let page = cover;
  const text = (s: string, x: number, y: number, size = 11, color = ink) =>
    page.drawText(s, { x, y, font, size, color });
  const right = (s: string, y: number, size = 10, color = muted) =>
    text(s, 555 - width(s, size), y, size, color);
  function link(target: string | PDFPage, x: number, y: number, w: number, h: number) {
    const action = typeof target === "string"
      ? { A: { S: "URI", URI: PDFString.of(new URL(target).href) } }
      : { Dest: [target.ref, "Fit"] };
    page.node.addAnnot(pdf.context.register(pdf.context.obj({
      Type: "Annot", Subtype: "Link", Rect: [x, y, x+w, y+h], Border: [0, 0, 0], ...action,
    })));
  }
  function rule(y: number) {
    page.drawLine({ start: { x: 40, y }, end: { x: 555, y }, color: mist, thickness: 1.3 });
  }

  // Vector overview from the same roads as KyrgyzMap. The road data is much
  // denser than the printed overview, so discard sub-point movements.
  text("Kyrgyzstan360", 40, 790, 17, pine);
  const hasGuide = notes.some(n => n.kind === "place" || n.kind === "border");
  right(hasGuide ? (ru ? "ГАЙДБУК  /  МАРШРУТ" : "GUIDEBOOK  /  ITINERARY") :
    (ru ? "МАРШРУТ ЭКСПЕДИЦИИ" : "EXPEDITION ITINERARY"), 792, 10, orange);
  text(title, 40, 733, 32);
  text(subtitle, 40, 704, 13, pine);
  // The four-stage itinerary leaves one extra row for its taller map.
  const mapBottom = kg ? 425 : 472;
  page.drawRectangle({ x: 40, y: mapBottom, width: 515, height: 678 - mapBottom, color: mist });
  const project = (lng: number, lat: number) => kg
    ? { x: 101 + (lng - 72) * 55, y: 466 + (lat - 40.5) * 74 }
    : { x: 77 + (lng - 59) * 22, y: 513 + (lat - 39) * 28 };
  function trace(road: number[][], color = pine, dash?: number[]) {
    let path = "", prev = { x: 0, y: 0 };
    for (const [lng, lat] of road) {
      const p = project(lng, lat);
      if (Math.hypot(p.x - prev.x, p.y - prev.y) < 1) continue;
      path += (path ? "L" : "M") + p.x.toFixed(1) + " " + (-p.y).toFixed(1);
      prev = p;
    }
    page.drawSvgPath(path, { x: 0, y: 0, borderWidth: 1.5, borderColor: color, borderDashArray: dash });
  }
  for (const road of Object.values(kg ? kyrgyzstanRoute.roads : asiaRoute.roads)) trace(road);
  if (kg) {
    const { tracks, walks } = kyrgyzstanRoute;
    for (const { lines, color, dash, x, label } of [
      { lines: tracks, color: rgb(.553, .329, .184), dash: [3, 2], x: 161, label: ru ? "Грунтовая дорога" : "Dirt track" },
      { lines: walks, color: ink, dash: [1, 2], x: 283, label: ru ? "Тропа" : "Trail" },
    ]) {
      for (const line of Object.values(lines)) trace(line, color, dash);
      page.drawLine({ start: { x, y: mapBottom-16 }, end: { x: x+19, y: mapBottom-16 },
        thickness: 1.5, color, dashArray: dash });
      text(label, x+24, mapBottom-19, 9, muted);
    }
  }
  function pin(point: { lat: number; lng: number; ru: string; en: string }, dx: number, dy: number, label?: string) {
    const { x, y } = project(point.lng, point.lat);
    page.drawCircle({ x, y, size: 4.3, color: orange, borderWidth: 1.3, borderColor: paper });
    text(label ?? point[lang], x + dx, y + dy, 10);
  }
  if (kg) {
    const p = kyrgyzstanRoute.points;
    pin(p.osh, -14, -17);
    pin(p.sarychelek, -29, 14);
    pin(p.kazarman, -29, 13);
    pin(p.sonkol, -24, 14, ru ? "Сон-Куль" : "Song-Kul");
    pin(p.tashrabat, -62, -4);
    pin(p["kel-suu"], -19, -17, ru ? "Кёль-Суу" : "Kel-Suu");
    pin(p.karakol, 9, 17);
    pin(p.enilchek, -23, -18);
    pin(p.bishkek, -22, 13);
  } else {
    const p = asiaRoute.points;
    pin(p.muynak, 10, -3, ru ? "Муйнак" : "Muynak");
    pin(p.khiva, -43, -4);
    pin(p.bukhara, -44, -15);
    pin(p.samarkand, -27, -37);
    pin(p.tashkent, -33, 13);
    pin(p.osh, 5, -15);
    pin(p.karakol, -28, -29);
    pin(p.almaty, -26, 13);
  }
  text(kg ? "KyrgyzMap · OSRM" : (ru ? "Схема пути · KyrgyzMap" : "Route overview · KyrgyzMap"),
    40, mapBottom-19, 9, muted);
  right("© OpenStreetMap contributors · ODbL", mapBottom-19, 9);
  link("https://www.openstreetmap.org/copyright", 380, mapBottom-23, 175, 15);
  text(ru ? "Этапы экспедиции" : "Expedition stages", 40, mapBottom-67, 20);
  right(summary, mapBottom-66, 11, pine);

  const categories = {
    spot: ru ? "СЕКРЕТНОЕ МЕСТО ЭМИЛЯ" : "EMIL’S PICK",
    tip: ru ? "СОВЕТ ЭМИЛЯ" : "EMIL’S TIP",
    border: ru ? "ГРАНИЦЫ И ПРОПУСКА" : "BORDERS & PERMITS",
    place: ru ? "ПО ПУТИ" : "ALONG THE WAY",
  };

  // Measure once with the actual embedded font, then lay out complete days.
  const days = program.map(({ day, km, [lang]: copy }) => {
    const distance = copy.distance ?? (km === null ? "" : "≈ " + km + (ru ? " км" : " km"));
    const heading = wrap(copy.route, 15, 398);
    const body = wrap(copy.description, 11.5, 398);
    const warning = wrap(copy.note ?? "", 10.5, 398);
    const overnightLabel = day === program.length ? (ru ? "Завершение" : "End of trip") : (ru ? "Ночёвка" : "Overnight");
    const overnight = wrap(overnightLabel + " · " + copy.overnight, 10.5, 398);
    const extra = notes.filter(n => n.day === day).map(n => {
      const heading = wrap(n.title, 11.5, 375);
      const body = wrap(n.text, 10.5, 375);
      const pin = n.kind === "spot" && n.coords
        ? (ru ? "Точка Эмиля" : "Emil’s pin") + "  ·  " + n.coords.lat.toFixed(6) + ", " + n.coords.lng.toFixed(6)
        : "";
      // Keep the name and arrow together and reserve a distinct tap target per stop.
      let x = 0, row = 0;
      const stops = (kg ? n.links ?? [] : []).filter(stop => stop.url.startsWith("https://")).map(stop => {
        const label = stop.title + " ↗";
        const w = width(label, 10.5);
        if (x && x + w > 375) { x = 0; row++; }
        const item = { label, url: stop.url, x, row, w };
        x += w + 18;
        return item;
      });
      const height = 42 + heading.length * 16 + body.length * 14 +
        (pin ? 20 : 0) + (stops.length ? (row + 1) * 21 : 0);
      return { ...n, heading, body, pin, stops, height };
    });
    const height = 39 + heading.length * 20 + body.length * 16 + warning.length * 15 + overnight.length * 15 +
      extra.reduce((h, note) => h + note.height, 0);
    return { day, distance, copy, heading, body, warning, overnight, extra, height };
  });
  for (const [index, stage] of stages.entries()) {
    const stageDays = days.slice(stage.start - 1, stage.end);
    const range = (ru ? "Дни " : "Days ") + stage.start + "–" + stage.end;
    const breaks = paginate(stageDays.map(d => d.height), 675);
    const firstPage = pdf.getPageCount() + 1;
    for (let i = 0; i < stageDays.length; i = breaks[i]) {
      page = newPage();
      text("Kyrgyzstan360", 40, 796, 13, pine);
      right((ru ? "ЭТАП " : "STAGE ") + (index + 1) + "   /   " + stages.length, 797, 10, orange);
      text(stage[lang], 40, 751, fit(stage[lang], 24, 422));
      right(range, 752, 11);
      const group = stageDays.slice(i, breaks[i]);
      const space = Math.min(26, (675 - group.reduce((h, d) => h + d.height, 0)) / group.length);
      let top = 727;
      for (const d of group) {
        rule(top);
        text((ru ? "День " : "Day ") + d.day, 40, top-27, 14, orange);
        if (d.copy.date) text(d.copy.date, 40, top-46, fit(d.copy.date, 10, 108), muted);
        if (d.distance) text(d.distance, 40, top - (d.copy.date ? 64 : 46), fit(d.distance, 11, 108), pine);
        let y = top-27;
        for (const s of d.heading) { text(s, 157, y, 15); y -= 20; }
        for (const s of d.body) { text(s, 157, y, 11.5); y -= 16; }
        for (const s of d.warning) { text(s, 157, y, 10.5, muted); y -= 15; }
        for (const s of d.overnight) { text(s, 157, y-3, 10.5, pine); y -= 15; }
        for (const n of d.extra) {
          const border = n.kind === "border" || n.kind === "tip";
          page.drawRectangle({ x: 157, y: y - n.height + 7, width: 398, height: n.height - 7,
            color: border ? rgb(.98,.94,.9) : mist });
          text(categories[n.kind], 168, y-15, 9, border ? orange : pine);
          if (n.url?.startsWith("https://")) {
            const label = n.kind === "spot" ? (ru ? "О месте ↗" : "Place details ↗") : (ru ? "Источник ↗" : "Source ↗");
            const w = width(label, 9);
            text(label, 544-w, y-15, 9, pine);
            link(n.url, 540-w, y-20, w+8, 18);
          }
          let baseline = y - 33;
          for (const s of n.heading) { text(s, 168, baseline, 11.5, pine); baseline -= 16; }
          for (const s of n.body) { text(s, 168, baseline, 10.5); baseline -= 14; }
          if (n.pin) {
            text(n.pin, 168, baseline-5, 10, pine);
            if (n.mapUrl?.startsWith("https://")) {
              const label = "Google Maps ↗";
              text(label, 544-width(label, 10), baseline-5, 10, pine);
              link(n.mapUrl, 164, baseline-10, 384, 17);
            }
            baseline -= 20;
          }
          for (const stop of n.stops) {
            const x = 168 + stop.x, yLink = baseline - 6 - stop.row * 21;
            text(stop.label, x, yLink, 10.5, pine);
            link(stop.url, x-4, yLink-5, stop.w+8, 19);
          }
          y -= n.height;
        }
        top -= d.height + space;
      }
    }
    page = cover;
    const y = mapBottom - 113 - index * 47;
    rule(y + 25);
    text(range, 40, y-3, 11, muted);
    text(stage[lang], 153, y-3, fit(stage[lang], 13, 325), ink);
    right((ru ? "стр. " : "p. ") + firstPage + "   →", y-3, 11, orange);
    link(pdf.getPage(firstPage-1), 40, y-21, 515, 46);
  }

  const intro = kg
    ? (ru
      ? "На карте около 2 700 км основного пути на машине. Расстояния по дням округлены, время в пути взято из путеводителя. Уточните у гида, открыты ли перевалы и какие пропуска нужны."
      : "The main drive on the map is about 2,700 km. Daily distances are rounded and travel times come from the guidebook. Ask your guide which mountain passes are open and which permits you need.")
    : (ru
      ? "Пример прошедшей экспедиции. Даты включают ночёвку. Километраж указан для переездов на машине. Перед поездкой уточните состояние дорог и правила пересечения границ для вашего гражданства."
      : "This itinerary is from a past expedition. Dates include the overnight stay. Distances refer to driving. Before travelling, check road conditions and the entry rules for your nationality.");
  wrap(intro, 11, 515).forEach((s, i) => text(s, 40, 117 - i * 16, 11, muted));
  for (const [i, sheet] of pdf.getPages().entries()) {
    page = sheet;
    rule(52);
    if (i === 0) text("KyrgyzMap", 40, 28, 10, pine);
    else {
      text(ru ? "← К этапам" : "← All stages", 40, 28, 10, pine);
      link(cover, 40, 21, 80, 21);
      text(title, 157, 28, 10, muted);
    }
    right((i+1) + "   /   " + pdf.getPageCount(), 28, 10);
  }
  return pdf.save();
}
