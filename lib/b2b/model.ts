export const stages = ["Не связывались", "Подготовка", "Отправлено", "Автоответ", "Ошибка доставки", "Получен ответ", "Переговоры", "Договорились", "Отложено", "Не писать"] as const;
export type PartnerMessage = {
  id: string; at: string; kind: "sent" | "reply" | "auto" | "bounce"; subject: string;
  address: string; url: string; snippet: string;
};
export type Partner = {
  id: string; name: string; market: string; website: string; productUrl: string; contactUrl: string;
  email: string; contactType: string; priority: string; fit: string; pitch: string; notes: string;
  stage: string; note: string; remindOn: string; revision: number; messages: PartnerMessage[]; firstRound: boolean;
};

export function validEdit(value: unknown): value is Pick<Partner,"id" | "revision" | "note" | "stage" | "remindOn"> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const fields = value as Record<string, unknown>;
  const { id, revision, note, stage, remindOn } = fields;
  return Object.keys(fields).length === 5 &&
    typeof id === "string" && /^[A-Z]{2}-[a-z0-9-]{1,180}$/.test(id) &&
    typeof revision === "number" && Number.isSafeInteger(revision) && revision >= 0 &&
    typeof note === "string" && note.length <= 2000 && !note.includes("\0") &&
    stages.some(s => s === stage) && typeof remindOn === "string" &&
    (!remindOn || (stage !== "Не писать" && /^20\d{2}-\d{2}-\d{2}$/.test(remindOn) &&
      Number.isFinite(Date.parse(remindOn)) && new Date(remindOn).toISOString().startsWith(remindOn)));
}
