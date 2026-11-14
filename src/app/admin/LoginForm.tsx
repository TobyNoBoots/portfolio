"use client";
import { sendJSONData } from "@/tools/Toolkit";

// login event handler
async function submitLogin(e: HTMLFormElement) {
  let user: string = e.user.value;
  let password: string = e.password.value;
  let jsonBody = {
    user: user,
    password: password,
  };

  let result: any = await sendJSONData(
    "http://localhost:3000/api/admin",
    jsonBody,
    "POST",
  );

  console.log(result);
}

export default function Admin() {
  return (
    <div className="flex flex-col items-center">
      <form
        className="mx-10 px-20 py-20 flex flex-col gap-2 items-start bg-mainLight dark:bg-mainDark rounded"
        onSubmit={(e) => {
          e.preventDefault();
          submitLogin(e.target);
        }}
      >
        <p className="self-center">Admin Panel</p>
        <label htmlFor="user">Username:</label>
        <input
          className="bg-secondaryLight dark:bg-secondaryDark px-1 text-black"
          type="text"
          id="user"
        ></input>
        <label htmlFor="password">Password:</label>
        <input
          className="bg-secondaryLight dark:bg-secondaryDark px-1 text-black"
          type="password"
          id="password"
        ></input>
        <button className="bg-accentLight dark:bg-accentDark px-2 hover:bg-orange-300 rounded">
          Submit
        </button>
      </form>
    </div>
  );
}
