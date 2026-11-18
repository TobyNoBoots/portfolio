import { getJSONData } from "@/tools/Toolkit";
import { Sample, Tech } from "@/tools/data.model";
import SamplesAdmin from "@/components/SamplesAdmin";
import { Suspense, ViewTransition } from "react";
import { connection } from "next/server";

const API_BASE_URL: string | undefined = process.env.BASE_URL;
const FETCH_SAMPLES_URL: string = `${API_BASE_URL}/api/samples`;
const FETCH_TECHS_URL: string = `${API_BASE_URL}/api/technologies`;

async function SampleData() {
  await connection();
  let samples: Sample[] = [];
  let techs: Tech[] = [];
  let nowTimestamp: number = Date.now();
  let now: Date = new Date(nowTimestamp);

  let newSample: Sample = {
    id: 0,
    name: "New Sample",
    url: "",
    screenshots: [],
    techs: [],
    description: "",
    thumbnail: "/plus.jpg",
    createdAt: now,
    updatedAt: now,
  };

  // error handling
  let error: boolean = false;
  try {
    // sample data
    let sampleResponse: any = await getJSONData(FETCH_SAMPLES_URL, 0);
    let sampleData: Sample[] = sampleResponse.samples;

    // go through the sample data and push each one into the samples array
    sampleData.forEach((sample: Sample) => {
      samples.push(sample);
    });
    // add the 'new sample' to the array
    samples.push(newSample);

    // tech data
    let techData: any = await getJSONData(FETCH_TECHS_URL, 0);
    techs = techData.technologies;
  } catch (e) {
    error = true;
  }

  return (
    <>
      {error ? ( // if json error
        <p>An error has occured</p>
      ) : samples.length > 0 ? (
        <SamplesAdmin
          samples={samples}
          placeholderSample={newSample}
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

export default function AuthorizedSamples() {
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
