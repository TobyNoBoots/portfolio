import Image from "next/image";
import { getJSONData } from "@/tools/Toolkit";
import { Sample } from "@/tools/data.model";
import Samples from "@/components/Samples";
import { connection } from "next/server";
import { Suspense, ViewTransition } from "react";
import { PuffLoader } from "react-spinners";

const API_BASE_URL: string | undefined = process.env.BASE_URL;
const FETCH_SAMPLES_URL: string = `${API_BASE_URL}/api/samples`;

// grab the sample data in a separate function
// return an error if no data is found
async function SampleData() {
  await connection();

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
      ) : (
        // if no samples

        <p>No samples available</p>
      )}
    </>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <ViewTransition exit="fade-out" default="none">
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-mainDark">
            <div className="loader"></div>
          </div>
        </ViewTransition>
      }
    >
      <SampleData />
    </Suspense>
  );
}
