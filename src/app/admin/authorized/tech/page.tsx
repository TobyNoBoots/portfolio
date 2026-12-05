import TechEdit from "@/components/TechEdit";
import { Tech } from "@/tools/data.model";
import { getJSONData } from "@/tools/Toolkit";

const API_BASE_URL: string | undefined = process.env.BASE_URL;
const FETCH_TECHS_URL: string = `${API_BASE_URL}/api/technologies`;

export default async function TechAdmin() {
  // empty tech array
  let techs: Tech[] = [];

  //   error handling
  let error: boolean = false;

  try {
    //   get the techs from the api
    let response: any = await getJSONData(FETCH_TECHS_URL, 0);

    techs = response.technologies;
  } catch (e) {
    error = true;
  }

  return (
    <>
      {error ? (
        <p>An error has occurred</p>
      ) : techs.length > 0 ? (
        <>
          {techs.map((tech) => (
            <TechEdit tech={tech} key={tech.id} />
          ))}
        </>
      ) : (
        <p>No techs found</p>
      )}
    </>
  );
}
