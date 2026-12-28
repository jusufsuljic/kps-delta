import type { Lang } from "./i18n";

const months = ["januar", "februar", "mart", "april", "maj", "juni", "juli", "august", "septembar", "oktobar", "novembar", "decembar"];

export function websiteEventDate(value: string | null, lang: Lang) {
  if (!value) return "";
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "";
  if (lang === "bs") return `${date.getUTCDate()}. ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}.`;
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(date);
}
