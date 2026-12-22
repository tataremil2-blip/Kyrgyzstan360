import {useRef, useState} from "react";
import type {Route} from "./local-trips";
import {decodeRouteFile, downloadRouteFile, maxRouteFileBytes} from "./route-file";
import "./route-files.css";

type Props = {
  lang:"ru"|"en";
  route?:Route;
  account:string;
  saved:boolean;
  fromFile?:boolean;
  save:()=>void;
  load:(route:Route)=>boolean;
};

export default function RouteFiles({lang,route,account,saved,fromFile,save,load}:Props) {
  const t = (en:string,ru:string) => lang==="ru" ? ru : en;
  const picker = useRef<HTMLInputElement>(null);
  const [reading,setReading] = useState(false);
  const [error,setError] = useState("");
  const [downloaded,setDownloaded] = useState(false);

  async function read(input:HTMLInputElement) {
    const file = input.files?.[0];
    input.value = ""; // Let the traveller retry with the same file.
    if (!file) return;
    setError("");
    setDownloaded(false);
    if (!file.size || file.size > maxRouteFileBytes) {
      setError(t("Select a non-empty KyrgyzMap route file up to ", "Выберите непустой файл маршрута KyrgyzMap до ") +
        maxRouteFileBytes / 1024 + t(" KB.", " КБ."));
      return;
    }
    setReading(true);
    try {
      const text = new TextDecoder("utf-8",{fatal:true}).decode(await file.arrayBuffer());
      if (picker.current !== input) return;
      const trip = decodeRouteFile(text);
      if (!trip) {
        setError(t("Choose a KyrgyzMap route file ending in .json. PDF and GPX files can’t be restored here.",
          "Выберите файл маршрута KyrgyzMap с расширением .json. PDF и GPX для восстановления не подходят."));
      } else if (!load(trip)) {
        setError(t("This route contains unavailable places or a programme that has changed. Your route is unchanged.",
          "В файле есть недоступные места или программа изменилась. Текущий маршрут остался на месте."));
      }
    } catch {
      setError(t("Could not read this file. Try another copy.", "Не удалось прочитать файл. Выберите другую копию."));
    } finally {
      if (picker.current === input) setReading(false);
    }
  }

  function download() {
    if (!route) return;
    setError("");
    setDownloaded(false);
    try {
      downloadRouteFile(route);
      setDownloaded(true);
    } catch {
      setError(t("Couldn’t download the route. Try again.", "Не удалось скачать маршрут. Попробуйте ещё раз."));
    }
  }

  return <section className="km-route-files" aria-label={t("Save and restore a route","Сохранение и восстановление маршрута")}>
    {route && <button type="button" className="km-primary km-save-route" disabled={saved || reading}
      onClick={()=>{setError("");setDownloaded(false);save();}}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M11 18h2"/></svg>
      {saved ? t("Saved on this device","Сохранено на устройстве") :
        <><span className="km-save-mobile">{t("Save on phone","Сохранить на телефоне")}</span>
          <span className="km-save-desktop">{t("Save on this device","Сохранить на устройстве")}</span></>}
    </button>}
    <div className="km-file-actions">
      {route && <button type="button" className="km-soft km-file-download" disabled={reading} onClick={download}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>
        {t("Download file","Скачать файл")}
      </button>}
      <button type="button" className="km-soft km-file-upload" disabled={reading}
        onClick={()=>picker.current?.click()}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m-5 5 5-5 5 5M4 15v5h16v-5"/></svg>
        {reading?t("Opening…","Открываем…"):t("Open from file","Загрузить из файла")}
      </button>
    </div>
    <input hidden className="km-file-input" ref={picker} type="file" accept=".json,application/json"
      aria-label={t("KyrgyzMap route file","Файл маршрута KyrgyzMap")} onChange={e=>void read(e.currentTarget)} />
    {error ? <p role="alert">{error}</p> : <p role="status">
      {downloaded ? t("Keep the .json file. You can open it on another device in My route.",
        "Сохраните файл .json. На другом устройстве его можно открыть в разделе «Мой маршрут».")
        : saved ? <>{t("Route saved in this browser. ","Маршрут сохранён в этом браузере. ")}
          <a href={account}>{t("My saved routes","Мои маршруты")} →</a></>
        : fromFile && route ? t("Your draft is untouched. Save this copy before closing the map.",
          "Черновик остался на месте. Сохраните копию перед закрытием карты.")
        : route ? t("Download a file to keep a backup or move your trip to another device.",
          "Для переноса на другое устройство или на случай очистки браузера скачайте файл.")
        : t("Open a KyrgyzMap route (.json).","Откройте файл маршрута KyrgyzMap (.json).")}
    </p>}
  </section>;
}
