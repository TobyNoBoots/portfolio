"use client";

export const dynamic = "force-dynamic";
import Image from "next/image";
import Jump from "@/components/Jump";
import { Sample, Tech } from "@/tools/data.model";
import { useEffect, useState } from "react";
import { easeInOut, motion, useMotionValue, useTransform } from "framer-motion";
import SampleEdit from "./SampleEdit";

// display each sample
export default function SamplesAdmin({
  samples,
  techs,
}: {
  samples: Sample[];
  techs: Tech[];
}) {
  // state variables
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [selected, setSelected] = useState<Sample>(samples[0]);

  // keep the interface up to date
  useEffect(() => {
    setSelected(samples[selectedIndex]);
  }, [selectedIndex]);

  return (
    <>
      <div className="flex flex-col gap-5">
        {/* map each sample to a new jump button */}
        <div className="flex flex-row w-full gap-2 flex-wrap justify-center">
          {samples.map((sample, index) => (
            <Jump
              sample={sample}
              key={sample.id}
              index={index}
              selectedIndex={selectedIndex}
              setSelectedIndex={setSelectedIndex}
            />
          ))}
        </div>

        {/* sample container */}
        <div className="flex flex-col items-center">
          <div key={selected.id}>
            {/* sample name */}
            <a href={selected.url} target="_blank">
              <h2> {selected.name} </h2>
            </a>

            {/* sample image */}
            <a href={selected.url} target="_blank">
              <motion.div
                initial={{ rotate: -5 }}
                animate={{ rotate: 5 }}
                transition={{
                  rotate: {
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                  },
                }}
                whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
              >
                <Image
                  src={selected.thumbnail}
                  alt="prophecy"
                  width={200}
                  height={200}
                  className="mx-auto mt-5 border border-accentLight rounded-2xl p-5 bg-secondaryLight dark:bg-secondaryDark"
                />
              </motion.div>

              {/* sample tech stack */}
            </a>
            <div className="flex flex-col gap-2 mt-5 mb-5">
              <i>{`Tech Stack: ${selected.techs?.map((tech) => ` ${tech.name}`)} `}</i>
            </div>

            {/* sample description */}
            <div className="bg-mainLight dark:bg-mainDark rounded-2xl flex flex-col gap-2 p-2">
              <p>{selected.description}</p>
            </div>

            <SampleEdit
              key={selected.id}
              sample={selected}
              techs={techs}
            ></SampleEdit>
          </div>
        </div>
      </div>
    </>
  );
}
