export const fallback = {
  games: [{name:"VEYRA",href:"/projects#veyra"},{name:"ASHEN",href:"/projects#ashen"},{name:"APEXIS RACING",href:"/projects#apexis-racing"}],
  esports: [] as {name:string;href:string}[],
  entertainment: [{name:"news",href:"/news"}],
  business: [{name:"company",href:"/company"},{name:"careers",href:"/careers"},{name:"internships",href:"/internships"}]
};
export type Navigation = typeof fallback;
export const groups = Object.keys(fallback) as (keyof Navigation)[];
export function validNavigation(value: unknown): value is Navigation {
  if (!value || typeof value !== "object") return false;
  return groups.every(key => {
    const items = (value as Navigation)[key];
    return Array.isArray(items) && items.every(item => item && typeof item.name === "string" &&
      typeof item.href === "string" && /^(?:\/(?!\/)|https:\/\/([a-z0-9-]+\.)*duckzrstudios\.com\/)/i.test(item.href)
      && !/[\\\s]/.test(item.href));
  });
}
