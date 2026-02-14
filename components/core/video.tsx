"use client";

import { type ComponentPropsWithoutRef } from "react";

type Props = ComponentPropsWithoutRef<"video"> & {
  src: string;
};

export default function Video({ src, className, ...videoProps }: Props) {
  return (
    <video
      className={className}
      autoPlay
      playsInline
      loop
      muted
      {...videoProps}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
