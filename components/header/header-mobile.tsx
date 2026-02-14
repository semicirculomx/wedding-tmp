"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Hamburger from "./icons/hamburger";
import HamburgerClose from "./icons/hamburguer-close";
import Logo from "./icons/logo";
import Services from "./services";

export default function HeaderMobile() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const handleOpenMenu = () => {
    setIsMenuOpen(true);

    // lock body scroll
    document.body.style.overflow = "hidden";
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);

    // unlock body scroll
    document.body.style.overflow = "scroll";
  };

  useEffect(() => {
    handleCloseMenu();
  }, [pathname]);

  return (
    <div className="desktop:hidden">
      <div className="border-b border-primary/10 p-2 pl-6">
        <div className="flex items-center justify-between">
          <Link href="/">
            <Logo />
          </Link>
          <button className={isMenuOpen ? "hidden" : ""}>
            <Hamburger onClick={handleOpenMenu} />
          </button>
          <button className={!isMenuOpen ? "hidden" : ""}>
            <HamburgerClose onClick={handleCloseMenu} />
          </button>
        </div>
      </div>

      <div
        className={clsx("h-section relative flex-1 overflow-scroll", {
          flex: isMenuOpen,
          hidden: !isMenuOpen,
        })}
      >
        <menu className="container flex h-full flex-col items-start justify-end divide-y divide-primary/10 font-display text-display-xs text-primary">
          <button
            className="flex w-full items-start py-8"
            type="button"
            onClick={() => setIsServicesOpen(true)}
          >
            Servicios +
          </button>
          <Link className="w-full py-8" href="/la-firma">
            La firma
          </Link>
          {/* <Link className="w-full py-8" href="/formacion">
            Formación
          </Link> */}
          <Link className="w-full py-8" href="/portfolio">
            Portfolio
          </Link>
          <Link className="w-full py-8" href="/magazine">
            Magazine
          </Link>
        </menu>

        <menu
          className={clsx(
            "absolute left-0 top-0 h-full w-full flex-col justify-between",
            {
              flex: isServicesOpen,
              hidden: !isServicesOpen,
            },
          )}
        >
          <div className="container font-display text-display-xs">
            <button
              className="flex w-full items-center gap-2 py-8"
              type="button"
              onClick={() => setIsServicesOpen(false)}
            >
              <img src="/icons/chevron.svg" width={16} height={16} />
              Servicios
            </button>
          </div>
          <Services />
        </menu>
      </div>
    </div>
  );
}
