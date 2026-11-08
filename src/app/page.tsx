import Image from "next/image";
import { connection } from "next/server";
import { getJSONData } from "@/tools/Toolkit";
import { Sample } from "@/tools/data.model";
import Samples from "@/components/Samples";

const API_BASE_URL: string | undefined = process.env.BASE_URL;
const FETCH_SAMPLES_URL: string = `${API_BASE_URL}/api/samples`;

export default async function Home() {
  let samples: Sample[] = [];
  
  // error handling
  let error: boolean = false;
  try {
    let data: any = await getJSONData(FETCH_SAMPLES_URL, 0);
    samples = data.samples;
  } catch (e) {
    error = true;
  }

  return (
    <>
    {error ? ( // if json error
      <p>An error has occured</p>

    ) : samples.length > 0 ? (
      <Samples samples={samples} />
      
    ) : ( // if no samples

      <p>No samples available</p>
      
    ) }
    </>
  );
}
