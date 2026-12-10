"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { LuPlay } from "react-icons/lu";

type DemoPlayerProps = {
  image: StaticImageData;
  alt: string;
  video?: string;
  label?: string;
};

export function DemoPlayer({
  image,
  alt,
  video,
  label = "Ver demo",
}: DemoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const frame =
    "relative overflow-hidden rounded-sm bg-navy-950 ring-1 ring-navy-600/70";
  const ratio = { aspectRatio: `${image.width} / ${image.height}` };

  if (!video) {
    return (
      <div className={frame} style={ratio}>
        <Image
          src={image}
          alt={alt}
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="size-full object-cover object-top"
        />
      </div>
    );
  }

  if (playing) {
    return (
      <div className={frame} style={ratio}>
        <video
          src={video}
          poster={image.src}
          controls
          autoPlay
          muted
          loop
          playsInline
          className="size-full object-contain"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className={`${frame} group block w-full text-left`}
      style={ratio}
    >
      <Image
        src={image}
        alt={alt}
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="size-full object-cover object-top transition-transform duration-500 ease-out-quint group-hover:scale-[1.015]"
      />
      <span className="absolute bottom-4 left-4 inline-flex min-h-11 items-center gap-2.5 rounded-full bg-navy-950 pr-5 pl-4 text-sm font-semibold text-ice transition-[background-color,color,scale] duration-200 ease-out-quint group-hover:bg-signal-500 group-hover:text-navy-950 group-active:scale-[0.97]">
        <LuPlay aria-hidden className="size-4 fill-current" />
        {label}
      </span>
    </button>
  );
}
