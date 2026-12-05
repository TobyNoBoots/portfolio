"use client";
import { sendJSONData } from "@/tools/Toolkit";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Admin({ loginUrl }: { loginUrl: string }) {
  const router = useRouter();

  const [waiting, setWaiting] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  // login event handler
  async function submitLogin(e: HTMLFormElement, loginUrl: string) {
    setWaiting(true);
    setError(false);

    let user: string = e.user.value;
    let password: string = e.password.value;

    // error handling for no user/pass
    if (!user || !password) {
      setWaiting(false);
      setError(true);
      setErrorMessage("Please enter a username and password");
      return;
    }

    let jsonBody = {
      user: user,
      password: password,
    };

    let result: any = await sendJSONData(loginUrl, jsonBody, "POST");
    console.log(result);

    if (result.status == 200) {
      router.push("/admin/authorized/sample");
    } else if (result.status == 404) {
      setWaiting(false);
      setError(true);
      setErrorMessage("Invalid username or password");
    } else {
      setWaiting(false);
      setError(true);
      setErrorMessage("An error has occured");
    }
  }

  return (
    <div className="flex flex-col items-center">
      <form
        className="mx-10 px-20 py-20 flex flex-col gap-2 items-start bg-mainLight dark:bg-mainDark rounded w-100 min-w-0"
        onSubmit={(e) => {
          e.preventDefault();
          submitLogin(e.target, loginUrl);
        }}
      >
        <p className="self-center">Admin Panel</p>
        <label htmlFor="user">Username:</label>
        <input
          className="bg-secondaryLight dark:bg-secondaryDark px-1 text-black w-full"
          type="text"
          id="user"
        ></input>
        <label htmlFor="password">Password:</label>
        <input
          className="bg-secondaryLight dark:bg-secondaryDark px-1 text-black w-full"
          type="password"
          id="password"
        ></input>
        <button
          className={`bg-accentLight dark:bg-accentDark px-2 rounded ${waiting ? "opacity-50" : "hover:bg-orange-300"} `}
          disabled={waiting}
        >
          Submit
        </button>
        <div className={`text-red-500 ${error ? "flex" : "hidden"}`}>
          {errorMessage}
        </div>
      </form>
    </div>
  );
}
