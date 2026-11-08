"use client";

import Image from "next/image";
import { Sample } from "./data.model";

// display each sample
export default function Samples({samples} : {samples: Sample[]}) { 
    return (
        <div className="flex flex-col justify-center items-center text-center max-w-sm border-4 border-white mx-auto" >
            {/* map each sample to html */}
            {samples.map((sample: Sample) => (
                <div key={sample.id}>
                    <p className="text-xl">{sample.name}</p>
                    <Image
                        src={"/dummy.jpg"}
                        width={500}
                        height={500}
                        alt={sample.name}
                    />
                    <p>{sample.description}</p>
                </div>
            ))}

        </div>
    );

};