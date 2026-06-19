import type { GlobalSettings, StoredResult } from "../types/result";

const RESULTS_KEY = "gia_results";
const SETTINGS_KEY = "gia_settings";

export function loadAllResults(): Record<string, StoredResult> {
  try {
    const raw = localStorage.getItem(RESULTS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, StoredResult>) : {};
  } catch {
    return {};
  }
}

export function loadResult(studentId: string): StoredResult | null {
  return loadAllResults()[studentId] ?? null;
}

export function saveResult(studentId: string, result: Omit<StoredResult, "savedAt">): void {
  const all = loadAllResults();
  all[studentId] = { ...result, savedAt: new Date().toISOString() };
  localStorage.setItem(RESULTS_KEY, JSON.stringify(all));
}

export function loadSettings(): GlobalSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw
      ? (JSON.parse(raw) as GlobalSettings)
      : { term: "III", nextTermBegins: "01/09/25" };
  } catch {
    return { term: "III", nextTermBegins: "01/09/25" };
  }
}

export function saveSettings(settings: GlobalSettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
