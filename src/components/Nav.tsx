"use client";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Yuji_Boku } from "next/font/google";
import Link from "next/link";
import { useState, useEffect } from "react";

import { motion, useMotionValue, useTransform } from "framer-motion";

const yujiBoku = Yuji_Boku({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export default function Nav() {
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {}, [visible]);

  return (
    <>
      <nav className="flex bg-accentLight dark:bg-accentDark h-25 items-center p-2 gap-2 pl-4 pr-4">
        <Link href={"/"}>
          <motion.h1
            className={`${yujiBoku.className} text-center text-4xl`}
            whileHover={{ scale: 1.1 }}
          >
            TobyNoBoots
          </motion.h1>
        </Link>

        <motion.button
          className="ml-auto"
          onClick={() => setVisible(!visible)}
          whileHover={{ scale: 1.1 }}
        >
          {" "}
          <FontAwesomeIcon
            icon={faBars}
            size="2x"
            className={`
              transition-transform duration-300 hover:cursor-pointer
              ${visible ? "rotate-90" : "rotate-0"}
             hover:text-accent`}
          />
        </motion.button>
      </nav>

      <div
        className={`
        overflow-hidden transition-all duration-300 bg-secondaryLight dark:bg-secondaryDark
        ${
          visible
            ? "max-h-50 opacity-100"
            : "max-h-0 max-w-0 opacity-0 pointer-events-none"
        } pt-5 pb-5 bg-accent text-gray-200 `}
      >
        <div className={`flex flex-col gap-2 max-w-fit mx-auto`}>
          <Link href={"/"}>
            <motion.h1
              className={`text-center text-2xl text-black  hover:text-secondary ${
                visible ? "" : ""
              }`}
              whileHover={{ scale: 1.3 }}
            >
              Home
            </motion.h1>
          </Link>

          <Link href={"/samples"}>
            <motion.h1
              className={`text-center text-2xl text-black hover:text-secondary ${
                visible ? "" : ""
              }`}
              whileHover={{ scale: 1.3 }}
            >
              Samples
            </motion.h1>
          </Link>

          <Link href={"/contact"}>
            <motion.h1
              className={`text-center text-2xl text-black hover:text-secondary ${
                visible ? "" : ""
              }`}
              whileHover={{ scale: 1.3 }}
            >
              Contact
            </motion.h1>
          </Link>
        </div>
      </div>
    </>
  );
}