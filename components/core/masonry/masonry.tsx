"use client";

import clsx from "clsx";
import MasonryLib from "react-masonry-css";

import "./masonry.css";

interface Props {
  className?: string;
  alignBottom?: boolean;
  children: React.ReactNode;
}

export default function Masonry({ className, alignBottom, children }: Props) {
  return (
    <MasonryLib
      breakpointCols={{ 768: 2, 1280: 3, default: 4 }}
      className={clsx(["masonry-grid", className])}
      columnClassName="masonry-grid__column"
    >
      {children}
    </MasonryLib>
  );
}
