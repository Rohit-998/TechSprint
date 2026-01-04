"use client";

import React from "react";
import { CardBody, CardContainer, CardItem } from "../components/ui/3d-card";

export function Card({ name, prompt, photo }) {
  return (
    <CardContainer className="w-full inter-var">
      <CardBody
        className="bg-gray-50 relative group/card dark:hover:shadow-2xl 
        dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] 
        border-black/[0.1] w-full rounded-xl p-6 border flex flex-col"
      >
        {/* Title */}
        <CardItem
          translateZ="50"
          className="text-lg font-bold text-neutral-600 dark:text-white"
        >
          {name}
        </CardItem>

        {/* Prompt */}
        <CardItem
          as="p"
          translateZ="60"
          className="text-neutral-500 text-sm mt-2 dark:text-neutral-300"
        >
          {prompt}
        </CardItem>

        {/* Image */}
        <CardItem translateZ="100" className="w-full mt-4">
          <div className="w-full h-60 overflow-hidden rounded-xl">
            <img
              src={photo}
              className="w-full h-full object-cover"
              alt="thumbnail"
            />
          </div>
        </CardItem>
      </CardBody>
    </CardContainer>
  );
}
