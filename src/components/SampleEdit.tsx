import { Sample, Tech } from "@/tools/data.model";
import { getJSONData, sendJSONData } from "@/tools/Toolkit";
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
  const [updatedThumbnail, setUpdatedThumbnail] = useState<string>(
    sample.thumbnail,
  );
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

  async function updateSample() {
    setLoading(true);
    let jsonBody;

    // if sample is existing (id not 0) update it
    // otherwise, create a new sample
    if (sample.id != 0) {
      jsonBody = {
        id: sample.id,
        name: updatedName,
        url: updatedUrl,
        thumbnail: updatedThumbnail,
        techs: updatedTechs,
        description: updatedDescription,
      };

      let updateResponse = await sendJSONData(
        UPDATE_SAMPLE_URL,
        jsonBody,
        "POST",
      );
    } else {
      jsonBody = {
        name: updatedName,
        url: updatedUrl,
        thumbnail: updatedThumbnail,
        techs: updatedTechs,
        screenshots: [],
        description: updatedDescription,
      };

      let createResponse = await sendJSONData(
        CREATE_SAMPLE_URL,
        jsonBody,
        "POST",
      );
    }

    let sampleData: any = await getJSONData(FETCH_SAMPLES_URL, 0);
    setCurrentSamples(sampleData.samples);
    setSelected(samples[0]);
    setLoading(false);
  }

  async function deleteSample() {
    let jsonBody = {
      id: sample.id,
    };

    let deleteResponse = await sendJSONData(
      DELETE_SAMPLE_URL,
      jsonBody,
      "DELETE",
    );

    console.log(jsonBody);
  }

  return (
    <div className="flex flex-col items-center">
      <form
        className="flex flex-col"
        onSubmit={(e) => {
          e.preventDefault();
          updateSample();
        }}
      >
        <label htmlFor="title">Title</label>
        <input
          id="title"
          value={updatedName}
          onChange={(e) => setUpdatedName(e.target.value)}
        ></input>
        <label htmlFor="url">URL</label>
        <input
          id="url"
          value={updatedUrl}
          onChange={(e) => setUpdatedUrl(e.target.value)}
        ></input>
        <label htmlFor="thumbnail">Thumbnail</label>
        <input
          id="thumbnail"
          value={updatedThumbnail}
          onChange={(e) => setUpdatedThumbnail(e.target.value)}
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
