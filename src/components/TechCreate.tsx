"use client";
import { useState } from "react";
import { sendJSONData } from "@/tools/Toolkit";

export default function TechCreate({ baseUrl }: { baseUrl: string }) {
  const [techName, setTechName] = useState<string>("");
  async function createTech() {
    let jsonBody = {
      name: techName,
    };

    let response: any = await sendJSONData(
      `${baseUrl}/api/admin/tech/create`,
      jsonBody,
      "POST",
    );

    console.log(response);
  }

  return (
    <div className="flex flex-col">
      <label htmlFor="techName">Tech Name:</label>
      <input
        type="text"
        name="techName"
        id="techName"
        onChange={(e) => {
          setTechName(e.target.value);
        }}
      ></input>
      <button onClick={createTech}>Create</button>
    </div>
  );
}
