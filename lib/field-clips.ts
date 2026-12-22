const lift = { id: "karakol-lift", portrait: true, ru: "Подъёмник среди елей в Караколе", en: "Through the spruce forest on the Karakol chairlift", fr: "Par la forêt d’épinettes sur le télésiège de Karakol", it: "Attraverso la foresta di abete sulla seggiovia di Karakol" };
const ridge = { id: "jyrgalan-ridge", portrait: true, ru: "На гребне над Жыргаланом", en: "On the ridge above Jyrgalan", fr: "Sur la crête au-dessus de Jyrgalan", it: "Sulla cresta sopra Jyrgalan" };
const powder = { id: "jyrgalan-powder", portrait: true, ru: "Спуск по свежему снегу в Жыргалане", en: "Riding fresh snow in Jyrgalan", fr: "Riding neige fraîche en Jyrgalan", it: "Neve fresca di equitazione a Jyrgalan" };
const yurts = { id: "song-kul-yurts", portrait: true, ru: "Между юртами на берегу Сон-Куля", en: "A glimpse of Song-Kul between the yurts", fr: "Un aperçu de Son-Koul entre les yourtes", it: "Uno sguardo di Song-Kul tra gli yurts" };
const lake = { id: "kel-suu-boat", portrait: true, ru: "Скалы Кёль-Суу с воды", en: "Kel-Suu’s cliffs from the water", fr: "Les falaises de Kel-Suu vues du bateau", it: "Le scogliere di Kel-Suu dall’acqua" };
const rocks = { id: "jeti-oguz-rocks", portrait: true, ru: "Красные скалы Джети-Огуза", en: "The red cliffs of Jeti-Oguz", fr: "Les falaises rouges de Jeti-Oguz", it: "Le scogliere rosse di Jeti-Oguz" };
const stream = { id: "arashan-stream", portrait: true, ru: "У реки в Алтын-Арашане", en: "By the river in Altyn Arashan", fr: "Par la rivière à Altyn Arashan", it: "Dal fiume ad Altyn Arashan" };
const gorge = { id: "barskoon", portrait: true, ru: "В ущелье Барскоон", en: "Inside Barskoon Gorge", fr: "À l’intérieur de la gorge de Barskoon", it: "Interno Barskoon Gorge" };

export const homeClips = [yurts, stream, powder];
export const winterClips = [lift, ridge, powder];
export const tourClips = [lake, yurts, rocks];
export const eastClips = [rocks, gorge, stream];
export const jeepClips = [
  { id: "foothill-track", ru: "По грунтовой дороге к югу от Бишкека", en: "A dirt track south of Bishkek", fr: "Une piste de terre au sud de Bichkek", it: "Una pista di sporcizia a sud di Bishkek" },
  { id: "red-ridge", ru: "Остановка над красными скалами", en: "A stop above the red cliffs", fr: "Un arrêt au-dessus des falaises rouges", it: "Una fermata sopra le scogliere rosse" },
];
