import Image from "next/image";
import { connection } from "next/server";
import { getJSONData } from "@/components/Toolkit";
import { Sample } from "@/components/data.model";
import Samples from "@/components/Samples";

const API_BASE_URL: string | undefined = process.env.BASE_URL;
const FETCH_SAMPLES_URL: string = `${API_BASE_URL}/api/samples`;


export default async function Home() {
  let data: any = await getJSONData(FETCH_SAMPLES_URL, 0);
  let samples: Sample[] = data.samples;

  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans dark:bg-black">
      TobyNoBoots
      <Samples samples={samples} />
    </div>
  );
}
