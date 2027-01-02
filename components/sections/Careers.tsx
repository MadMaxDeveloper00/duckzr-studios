import {getRoles} from "@/lib/careers";
import CareerBoard from "./CareerBoard";

export default async function Careers({filters}:{filters?:string[]}){
  return <CareerBoard roles={await getRoles()} filters={filters} key={JSON.stringify(filters)}/>;
}
