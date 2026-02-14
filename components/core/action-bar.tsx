"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";
import { Collapse } from "react-collapse";

interface Props {
  className?: boolean;
  children: React.ReactNode;
}

export default function ActionBar({ className, children }: Props) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setExpanded(
        window.scrollY > 200 &&
          window.scrollY <
            document.body.clientHeight - window.innerHeight - 1000,
      );
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={clsx(
        "fixed bottom-0 z-20 w-screen border-t border-primary/10 bg-beige-light",
        className,
      )}
    >
      <Collapse isOpened={expanded}>{children}</Collapse>
    </div>
  );
}
