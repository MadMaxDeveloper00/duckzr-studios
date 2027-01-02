import local from "@/data/roles.json";
export type Role=typeof local[number];
function valid(role:Role){
  return role && Number.isSafeInteger(role.id) && role.id>0 &&
    Number.isInteger(role.team) && role.team>=0 && role.team<6 &&
    [role.pt, role.es, role.en, role.game, role.skills].every(v=>typeof v==="string" && v.length>0 && v.length<=180);
}
export async function getRoles():Promise<Role[]>{
  try{
    const url=new URL("/api/website/careers",process.env.DUCKZR_API_ORIGIN || "https://duckzr-studios-api-production.up.railway.app");
    const r=await fetch(url,{next:{revalidate:300},signal:AbortSignal.timeout(1800),redirect:"error"});
    if(r.ok){
      const data:unknown=await r.json();
      if(Array.isArray(data)&&data.every(valid)&&new Set(data.map(r=>r.id)).size===data.length)return data;
    }
  }catch{/* offline */}
  return local;
}
