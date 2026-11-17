import { Sample, Tech } from "@/tools/data.model";
import { getJSONData, sendFormData, sendJSONData } from "@/tools/Toolkit";
import { data } from "motion/react-client";
import { useEffect, useState } from "react";

export default function SampleEdit({
  sample,
  techs,
  setCurrentSamples,
  baseUrl,
  setLoading,
  setSelected,
  samples,
}: {
  sample: Sample;
  techs: Tech[];
  setCurrentSamples: Function;
  baseUrl: string;
  setLoading: Function;
  setSelected: Function;
  samples: Sample[];
}) {
  // updated sample information
  const [updatedName, setUpdatedName] = useState<string>(sample.name);
  const [updatedUrl, setUpdatedUrl] = useState<string>(sample.url);
  const [updatedThumbnail, setUpdatedThumbnail] = useState<File>();
  const [updatedTechs, setUpdatedTechs] = useState<Tech[]>([
    ...(sample.techs ?? []),
  ]);
  const [updatedDescription, setUpdatedDescription] = useState<string>(
    sample.description,
  );
  const FETCH_SAMPLES_URL: string = `${baseUrl}/api/samples`;
  const UPDATE_SAMPLE_URL: string = `${baseUrl}/api/admin/samples/update`;
  const CREATE_SAMPLE_URL: string = `${baseUrl}/api/admin/samples/create`;
  const DELETE_SAMPLE_URL: string = `${baseUrl}/api/admin/samples/delete`;

  // ---------------- update or create a sample
  async function updateSample(formData: FormData) {
    setLoading(true);
    let jsonBody;
    formData.append(
      "techs",
      JSON.stringify(updatedTechs.map((tech) => tech.id)),
    );
    formData.append("screenshots", "[]");

    // if sample is existing (id not 0) update it
    // otherwise, create a new sample
    if (sample.id != 0) {
      let updateResponse = await sendFormData(
        UPDATE_SAMPLE_URL,
        formData,
        "POST",
      );

      console.log(updateResponse);
    } else {
      let createResponse = await sendFormData(
        CREATE_SAMPLE_URL,
        formData,
        "POST",
      );
    }

    let sampleData: any = await getJSONData(FETCH_SAMPLES_URL, 0);
    setCurrentSamples(sampleData.samples);
    setSelected(samples[0]);
    setLoading(false);
  }

  // ---------------- delete a sample
  async function deleteSample() {
    let jsonBody = {
      id: sample.id,
    };

    let deleteResponse = await sendJSONData(
      DELETE_SAMPLE_URL,
      jsonBody,
      "DELETE",
    );
  }

  return (
    <div className="flex flex-col items-center">
      <form
        className="flex flex-col"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          updateSample(data);
        }}
      >
        <input type="hidden" name={sample.id.toString()} />
        <label htmlFor="name">Title</label>
        <input
          id="name"
          name="name"
          value={updatedName}
          onChange={(e) => setUpdatedName(e.target.value)}
        ></input>
        <label htmlFor="url">URL</label>
        <input
          id="url"
          name="url"
          value={updatedUrl}
          onChange={(e) => setUpdatedUrl(e.target.value)}
        ></input>
        <label htmlFor="thumbnail">Thumbnail</label>
        <input
          id="thumbnail"
          name="thumbnail"
          type="file"
          onChange={(e) => setUpdatedThumbnail(e.target.files![0])}
        ></input>
        <div>Techs</div>
        {/* map the techs to checkboxes */}
        {techs.map((tech) => (
          <div className="flex flex-row gap-5" key={tech.id}>
            <label htmlFor={`${tech.id}`}>{tech.name}</label>
            <input
              id={`${tech.id}`}
              type="checkbox"
              value={tech.id}
              checked={updatedTechs.some(
                (sampleTech) => sampleTech.id === tech.id,
              )}
              // if the box is checked, add its associated tech to the array
              // otherwise, remove its associated tech from the array
              onChange={(e) => {
                if (e.target.checked) {
                  setUpdatedTechs((prev) => [...prev, tech]);
                } else {
                  setUpdatedTechs((prev) =>
                    prev.filter((sampleTech) => sampleTech.id !== tech.id),
                  );
                }
              }}
            ></input>
          </div>
        ))}
        <label htmlFor="description"></label>
        <textarea
          id="description"
          name="description"
          value={updatedDescription}
          readOnly={false}
          onChange={(e) => setUpdatedDescription(e.target.value)}
        ></textarea>
        <div className="flex flex-row gap-10 justify-center mt-5">
          <button className="bg-accentLight dark:bg-accentDark px-2 hover:bg-orange-300 rounded">
            {`${sample.id == 0 ? "Create" : "Save"}`}
          </button>
          <button
            className={`bg-red-300 dark:bg-red-500 px-2 hover:bg-orange-300 rounded ${sample.id == 0 ? "hidden" : "flex"}`}
            onClick={(e) => {
              e.preventDefault();
              deleteSample();
            }}
          >
            Delete
          </button>
        </div>
      </form>
    </div>
  );
}
