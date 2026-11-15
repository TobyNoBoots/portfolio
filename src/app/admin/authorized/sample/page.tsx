import { getJSONData } from "@/tools/Toolkit";
import { Sample, Tech } from "@/tools/data.model";
import SamplesAdmin from "./SamplesAdmin";
import { MoonLoader, PuffLoader } from "react-spinners";

const API_BASE_URL: string | undefined = process.env.BASE_URL;
const FETCH_SAMPLES_URL: string = `${API_BASE_URL}/api/samples`;
const FETCH_TECHS_URL: string = `${API_BASE_URL}/api/technologies`;

export default async function AuthorizedSamples() {
  let samples: Sample[] = [];
  let techs: Tech[] = [];

  // error handling
  let error: boolean = false;
  try {
    // sample data
    let sampleData: any = await getJSONData(FETCH_SAMPLES_URL, 0);
    samples = sampleData.samples;

    // tech data
    let techData: any = await getJSONData(FETCH_TECHS_URL, 0);
    techs = techData.technologies;
  } catch (e) {
    error = true;
  }

  return (
    <>
      {error ? (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-mainDark">
          <PuffLoader color="#ffffff" size={60} />
        </div>
      ) : (
        <div></div>
      )}

      {error ? ( // if json error
        <p>An error has occured</p>
      ) : samples.length > 0 ? (
        <SamplesAdmin
          samples={samples}
          techs={techs}
          baseUrl={API_BASE_URL ?? ""}
        />
      ) : (
        // if no samples

        <p>No samples available</p>
      )}
    </>
  );
}
