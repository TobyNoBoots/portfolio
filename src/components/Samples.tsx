"use client";

import Image from "next/image";
import Jump from "./Jump";
import { Sample } from "@/tools/data.model";
import { useEffect, useState } from "react";
import { easeInOut, motion, useMotionValue, useTransform } from "framer-motion";


// display each sample
export default function Samples({samples} : {samples: Sample[]}) { 
    // state variables
    const [selectedIndex, setSelectedIndex] = useState<number>(0);
    const [selected, setSelected] = useState<Sample>(samples[0]);

    // keep the interface up to date
    useEffect(() => {
        setSelected(samples[selectedIndex])
    }, [selectedIndex])

    return (
        <div className="flex flex-col gap-5">
            
            {/* map each sample to a new jump button */}
            <div className="flex flex-row w-full gap-2 flex-wrap justify-center">
                {samples.map((sample, index) => (
                    <Jump sample={sample} key={sample.id} index={index} selectedIndex={selectedIndex} setSelectedIndex={setSelectedIndex}/>
                ))}
            </div>

                
            <div className="flex flex-col items-center" >
                <div key={selected.id}>
                    <a href={selected.url} target="_blank">
                        <h2> {selected.name} </h2>
                    </a>
                        <p className="text-xl">{selected.name}</p>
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
                                    src="/dummy.jpg"
                                    alt="prophecy"
                                    width={200}
                                    height={200}
                                    className="mx-auto mt-5 border border-accentLight rounded-2xl p-5 bg-secondaryLight dark:bg-secondaryDark"
                                />
                                </motion.div>
                            </a>
                            <div className="flex flex-col gap-2 mt-5 mb-5">
                                <i>{selected.description}</i>
                            </div>
                            <div className="bg-mainLight dark:bg-mainDark rounded-2xl flex flex-col gap-2 p-2">
                                <p>{selected.description}</p>
                            </div>
                    </div>
            </div>
        </div>
    );

};