import { Tech } from "@/tools/data.model";

export default async function TechEdit({ tech }: { tech: Tech }) {
  return (
    <input name={tech.id.toString()} value={tech.name} key={tech.id}></input>
  );
}
