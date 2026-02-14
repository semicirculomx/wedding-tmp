"use client";

import clsx from "clsx";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import HeaderDesktop from "./header-desktop";
import HeaderMobile from "./header-mobile";

export default function Header() {
  const pathname = usePathname();
  const isTransparentPage = pathname === "/";

  const [data, setData] = useState({
    previousScrollPosition: 0,
    expanded: true,
    transparent: isTransparentPage,
  });

  const calcStyles = () => {
    const dvh = window.innerHeight;

    setData((prev) => ({
      ...prev,
      expanded:
        window.scrollY <= 0 || window.scrollY < data.previousScrollPosition,
      previousScrollPosition: window.scrollY,
      transparent: isTransparentPage && window.scrollY < dvh,
    }));
  };

  useEffect(() => {
    window.addEventListener("scroll", calcStyles);
    return () => {
      window.removeEventListener("scroll", calcStyles);
    };
  }, [data.previousScrollPosition]);

  useEffect(() => {
    calcStyles();
  }, [pathname]);

  return (
    <header
      className={clsx([
        "fixed top-0 z-30 flex max-h-dvh w-screen flex-col bg-beige-light fill-primary text-primary transition-all duration-300 ease-in-out hover:!bg-opacity-100 hover:!fill-primary hover:!text-primary",
        {
          "bg-opacity-0 !fill-base-light !text-base-light": data.transparent,
        },
        {
          "bg-opacity-100": !data.transparent,
        },
        { "translate-y-0": data.expanded },
        { "-translate-y-full": !data.expanded },
      ])}
    >
      <HeaderDesktop />
      <HeaderMobile />
    </header>
  );
}
