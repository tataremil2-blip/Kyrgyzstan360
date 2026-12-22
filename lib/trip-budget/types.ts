export type Copy = { ru: string; en: string; it: string; fr: string };
export type StayDay = { ids: string[]; overnight?: Copy; booking?: string };
export type OvernightStop = { label: string; booking?: string };
export type Activity = {
  id: string; label: Copy; places: string[]; unit: "person" | "group";
  price: number; selected: boolean; kind: "activity" | "ticket";
};
export type PublicRates = {
  version: string; fx: number; perKm: number; deposit: number;
  cars: { sedan: number; crossover: number; suv: number };
  lodging: number; meal: number; activities: Activity[];
};
export type Rates = PublicRates & {
  guide: number; secondDriver: number; guideStay: number; reserve: number; profit: number; commission: number;
};
export type ActivityChoice = { enabled?: boolean; count?: number; place?: string };
// "after" is the zero-based stop before a stay on a driving leg. Only
// reference keys and quantities cross the write boundary, never place names.
export type ViaNight = [after: number, key: string, count: number];
export type NightPlan = {
  stopNights: number[];
  stopKm?: number[];
  stopLabels?: Record<number, Copy>;
  via: {
    after: number; key: string; label: Copy | null; count: number; km: number;
    alternatives?: {key: string; label: Copy; km: number}[];
  }[];
  missing?: boolean;
  programme?: boolean;
};
export type BudgetInput = {
  mode?: "self" | "guided"; currency?: "USD" | "KGS"; travelers?: number;
  start?: string; end?: string; days?: number; stopNights?: number[];
  daysByNights?: boolean; autoNights?: boolean; viaNights?: ViaNight[];
  car?: "sedan" | "crossover" | "suv" | "custom"; daily?: number;
  insurance?: number; delivery?: number; limit?: number; excess?: number;
  pickupKm?: number; returnKm?: number; detourKm?: number;
  lodging?: boolean; stayCount?: number; room?: number;
  food?: boolean; foodCount?: number; meal?: number;
  ticket?: number; entry?: number;
  arashan?: "walk" | "horse" | "uaz";
  activities?: Record<string, ActivityChoice>;
};
export type BudgetItem = Activity & { enabled: boolean; count: number; place: string; amount: number };
export type Estimate = {
  rates: PublicRates; days: number; nights: number;
  stays?: NightPlan;
  travelers: number; guidedCars: 1 | 2 | null; guidedTransport: number | null;
  roadKm: number | null; driveKm: number | null; guidedKm: number | null;
  items: BudgetItem[]; uazDays: number;
  lodging: number; meals: number; activities: number; tickets: number;
  rent: number; insurance: number; delivery: number;
  excessKm: number | null; excess: number | null; fuel: number | null;
  self: number | null; deposit: number; budget: number | null; guided: number | null;
  delta: number | null; netDelta: number | null;
};
export type BudgetRoute = { ids: string[]; tour?: string; guide?: string };
export type EstimateSnapshot = { input: BudgetInput; version: string; amount: number | null };
export type SavedBudget = {
  id: string; revision: number; route: BudgetRoute; snapshot: EstimateSnapshot; updated: number;
};
export type BudgetSummary = Pick<SavedBudget, "id" | "revision" | "updated"> & {
  title: Copy; amount: number | null; guided: boolean; travelers: number; start?: string; stale: boolean;
};
