"use client";

import Button from "@components/core/button";
import { useEffect, useState } from "react";
import { Collapse } from "react-collapse";

export default function ContactButton() {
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
    <div className="w-100 fixed bottom-0 right-0 z-30 desktop:hidden">
      <Collapse isOpened={expanded}>
        <div className="p-4">
          <Button as="a" href="/contacto">
            ¿Hablamos?
          </Button>
        </div>
      </Collapse>
    </div>
  );
}
