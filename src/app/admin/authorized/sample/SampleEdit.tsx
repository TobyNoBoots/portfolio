import { Sample, Tech } from "@/tools/data.model";
import { getJSONData, sendJSONData } from "@/tools/Toolkit";
import { useEffect, useState } from "react";

export default function SampleEdit({
  sample,
  techs,
  setCurrentSamples,
  baseUrl,
  setLoading,
}: {
  sample: Sample;
  techs: Tech[];
  setCurrentSamples: Function;
  baseUrl: string;
  setLoading: Function;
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

  async function updateSample() {
    setLoading(true);
    let jsonBody = {
      id: sample.id,
      name: updatedName,
      url: updatedUrl,
      thumbnail: updatedThumbnail,
      techs: updatedTechs,
      description: updatedDescription,
    };

    let sendResponse = await sendJSONData(UPDATE_SAMPLE_URL, jsonBody, "POST");

    let sampleData: any = await getJSONData(FETCH_SAMPLES_URL, 0);
    setCurrentSamples(sampleData.samples);
    setLoading(false);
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
        <label htmlFor="techs">Techs</label>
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
        <button className="bg-accentLight dark:bg-accentDark px-2 hover:bg-orange-300 rounded">
          Save
        </button>
      </form>
    </div>
  );
}
