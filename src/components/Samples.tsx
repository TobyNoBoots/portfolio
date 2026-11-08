"use client";

import Image from "next/image";
import { Sample } from "./data.model";
import { ReactEventHandler, SyntheticEvent } from "react";

// display each sample
export default function Samples({samples} : {samples: Sample[]}) { 
    return (
        <div>
            {/* map each sample to html */}
            {samples.map((sample: Sample) => (
                <div key={sample.id}>
                    <p>{sample.name}</p>
                    <p>{sample.url}</p>
                    <Image
                        src={"/dummy.jpg"}
                        width={500}
                        height={500}
                        alt={sample.name}
                    />
                </div>
            ))}

        </div>
    );

};