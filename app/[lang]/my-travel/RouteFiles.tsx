import {useRef, useState} from "react";
import type {Route} from "./local-trips";
import {decodeRouteFile, downloadRouteFile, maxRouteFileBytes} from "./route-file";
import "./route-files.css";

type Props = {
  lang:"ru" | "en" | "it" | "fr";
  route?:Route;
  account:string;
  saved:boolean;
  fromFile?:boolean;
  save:()=>void;
  load:(route:Route)=>boolean;
};

export default function RouteFiles({lang,route,account,saved,fromFile,save,load}:Props) {
  const t = (en:string,ru:string, it: string, fr: string) => lang === "ru" ? ru : lang === "fr" ? fr : lang === "it" ? it : en;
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
      setError(t("Select a non-empty KyrgyzMap route file up to ", "Выберите непустой файл маршрута KyrgyzMap до ", "Seleziona un file KyrgyzMap non vuoto di massimo ", "Choisissez un fichier d’itinéraire KyrgyzMap non vide de taille inférieure ou égale à ") +
        maxRouteFileBytes / 1024 + t(" KB.", " КБ.", " KB.", " Ko."));
      return;
    }
    setReading(true);
    try {
      const text = new TextDecoder("utf-8",{fatal:true}).decode(await file.arrayBuffer());
      if (picker.current !== input) return;
      const trip = decodeRouteFile(text);
      if (!trip) {
        setError(t("Choose a KyrgyzMap route file ending in .json. PDF and GPX files can’t be restored here.",
          "Выберите файл маршрута KyrgyzMap с расширением .json. PDF и GPX для восстановления не подходят.", "Scegli un file di itinerario KyrgyzMap con estensione .json. Qui non puoi ripristinare file PDF o GPX.", "Choisissez un itinéraire KyrgyzMap au format .json. Les fichiers PDF et GPX ne peuvent pas être restaurés ici."));
      } else if (!load(trip)) {
        setError(t("This route contains unavailable places or a programme that has changed. Your route is unchanged.",
          "В файле есть недоступные места или программа изменилась. Текущий маршрут остался на месте.", "Il file contiene luoghi non disponibili o un programma che è cambiato. Il tuo itinerario resta invariato.", "Certains lieux ne sont plus disponibles ou le programme a changé. Votre itinéraire reste inchangé."));
      }
    } catch {
      setError(t("Could not read this file. Try another copy.", "Не удалось прочитать файл. Выберите другую копию.", "Impossibile leggere il file. Prova con un’altra copia.", "Lecture du fichier impossible. Essayez une autre copie."));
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
      setError(t("Couldn’t download the route. Try again.", "Не удалось скачать маршрут. Попробуйте ещё раз.", "Impossibile scaricare l’itinerario. Riprova.", "Téléchargement de l’itinéraire impossible. Réessayez."));
    }
  }

  return <section className="km-route-files" aria-label={t("Save and restore a route","Сохранение и восстановление маршрута", "Salva e ripristina un itinerario", "Enregistrer et restaurer un itinéraire")}>
    {route && <button type="button" className="km-primary km-save-route" disabled={saved || reading}
      onClick={()=>{setError("");setDownloaded(false);save();}}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M11 18h2"/></svg>
      {saved ? t("Saved on this device","Сохранено на устройстве", "Salvato su questo dispositivo", "Enregistré sur cet appareil") :
        <><span className="km-save-mobile">{t("Save on phone","Сохранить на телефоне", "Salva sul telefono", "Enregistrer sur le téléphone")}</span>
          <span className="km-save-desktop">{t("Save on this device","Сохранить на устройстве", "Salva su questo dispositivo", "Enregistrer sur cet appareil")}</span></>}
    </button>}
    <div className="km-file-actions">
      {route && <button type="button" className="km-soft km-file-download" disabled={reading} onClick={download}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>
        {t("Download file","Скачать файл", "Scarica file", "Télécharger le fichier")}
      </button>}
      <button type="button" className="km-soft km-file-upload" disabled={reading}
        onClick={()=>picker.current?.click()}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m-5 5 5-5 5 5M4 15v5h16v-5"/></svg>
        {reading?t("Opening…","Открываем…", "Apertura…", "Ouverture…"):t("Open from file","Загрузить из файла", "Apri da file", "Ouvrir un fichier")}
      </button>
    </div>
    <input hidden className="km-file-input" ref={picker} type="file" accept=".json,application/json"
      aria-label={t("KyrgyzMap route file","Файл маршрута KyrgyzMap", "File di itinerario KyrgyzMap", "Fichier d’itinéraire KyrgyzMap")} onChange={e=>void read(e.currentTarget)} />
    {error ? <p role="alert">{error}</p> : <p role="status">
      {downloaded ? t("Keep the .json file. You can open it on another device in My route.",
        "Сохраните файл .json. На другом устройстве его можно открыть в разделе «Мой маршрут».", "Conserva il file .json. Puoi aprirlo su un altro dispositivo in «Il mio itinerario».", "Conservez le fichier .json. Vous pourrez l’ouvrir sur un autre appareil dans Mon itinéraire.")
        : saved ? <>{t("Route saved in this browser. ","Маршрут сохранён в этом браузере. ", "Itinerario salvato in questo browser. ", "Itinéraire enregistré dans ce navigateur. ")}
          <a href={account}>{t("My saved routes","Мои маршруты", "I miei itinerari salvati", "Mes itinéraires enregistrés")} →</a></>
        : fromFile && route ? t("Your draft is untouched. Save this copy before closing the map.",
          "Черновик остался на месте. Сохраните копию перед закрытием карты.", "La bozza resta invariata. Salva questa copia prima di chiudere la mappa.", "Votre brouillon reste inchangé. Enregistrez cette copie avant de fermer la carte.")
        : route ? t("Download a file to keep a backup or move your trip to another device.",
          "Для переноса на другое устройство или на случай очистки браузера скачайте файл.", "Scarica un file per conservare una copia di sicurezza o trasferire il viaggio su un altro dispositivo.", "Téléchargez un fichier pour conserver une copie ou transférer le voyage sur un autre appareil.")
        : t("Open a KyrgyzMap route (.json).","Откройте файл маршрута KyrgyzMap (.json).", "Apri un itinerario KyrgyzMap (.json).", "Ouvrir un itinéraire KyrgyzMap (.json).")}
    </p>}
  </section>;
}
