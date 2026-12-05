"use client";
import { Tech } from "@/tools/data.model";
import { sendJSONData } from "@/tools/Toolkit";
import { useState } from "react";

export default function TechEdit({
  tech,
  baseUrl,
}: {
  tech: Tech;
  baseUrl: string;
}) {
  // update Tech information
  const [updatedName, setUpdatedName] = useState<string>(tech.name);
  const [deleteMessage, setDeleteMessage] = useState<string>("Delete");
  const [deleteConfirm, setDeleteConfirm] = useState<Number>(0);

  async function onRename() {
    let jsonBody = {
      id: tech.id,
      name: updatedName,
    };

    let response: any = await sendJSONData(
      `${baseUrl}/api/admin/tech/update`,
      jsonBody,
      "POST",
    );
    console.log(response);
  }

  async function onDelete() {
    // check the state of confirmation for deletion
    switch (deleteConfirm) {
      case 0:
        setDeleteMessage("Click to confirm");
        setDeleteConfirm(1);
        return;
      case 1:
        let jsonBody = {
          id: tech.id,
        };

        let response: any = await sendJSONData(
          `${baseUrl}/api/admin/tech/delete`,
          jsonBody,
          "DELETE",
        );
    }
  }

  return (
    <>
      <input
        name={tech.id.toString()}
        value={updatedName}
        onChange={(e) => {
          setUpdatedName(e.target.value);
        }}
      ></input>
      <button onClick={onRename}>Rename</button>
      <button onClick={onDelete}>{deleteMessage}</button>
    </>
  );
}
