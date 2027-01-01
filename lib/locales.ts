export const languages = {
  "pt-br": "Português (Brasil)",
  "en-us": "English (US)",
  "es-es": "Español",
};
export type Locale = keyof typeof languages;
export function isLocale(value: string): value is Locale {
  return Object.hasOwn(languages, value);
}
export function detect(saved: string, accept: string): Locale {
  if (isLocale(saved)) return saved;
  const choices = accept.toLowerCase().split(",").map(item => {
    const [tag, weight] = item.trim().split(/\s*;\s*q=/);
    return { tag, q: Number(weight ?? 1) };
  }).filter(x => x.q > 0 && x.q <= 1).sort((a,b) => b.q-a.q);
  for (const {tag} of choices) {
    const code = Object.keys(languages).find(k => k.startsWith(tag.split("-")[0]+"-"));
    if (code && isLocale(code)) return code;
  }
  return "en-us";
}
