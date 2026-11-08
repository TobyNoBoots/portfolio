"use client";

import Image from "next/image";
import Jump from "./Jump";
import { Sample } from "@/tools/data.model";
import { useEffect, useState } from "react";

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


            <div className="flex flex-col justify-center items-center text-center max-w-sm border-4 border-white mx-auto" >
                    <div key={selected.id}>
                        <p className="text-xl">{selected.name}</p>
                        <Image
                            src={"/dummy.jpg"}
                            width={500}
                            height={500}
                            alt={selected.name}
                        />
                        <p>{selected.description}</p>
                    </div>
            </div>
        </div>
    );

};