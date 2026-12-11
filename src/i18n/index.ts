import { ca, t as cat } from "./ca";
import { es, esExtra } from "./es";
export type Idioma = "ca" | "es";
export function translate(key: string, lang: Idioma = "ca"): string {
  if (lang === "ca") return cat(key);
  if (key in esExtra) return esExtra[key];
  const value = key.split(".").reduce<any>((acc,k) => acc?.[k], es);
  return typeof value === "string" ? value : cat(key);
}
