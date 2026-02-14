"use client";

import {
  safePolygon,
  useFloating,
  useHover,
  useInteractions,
} from "@floating-ui/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import MenuItemWrapper from "./menu-item-wrapper";
import Services from "./services";

interface Props {
  children: React.ReactNode;
  popupId: string;
}

export default function MenuPanelButton({ children, popupId }: Props) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const { refs, floatingStyles, context } = useFloating({
    open: isOpen,
    onOpenChange: setIsOpen,
  });

  const hover = useHover(context, { move: true, handleClose: safePolygon() });

  const { getReferenceProps, getFloatingProps } = useInteractions([hover]);

  const isActive = [
    "/wedding-mentoring",
    "/wedding-coaching",
    "/the-total-experience",
    "/the-wedding-essence",
    "/the-wedding-day",
  ].some((path) => pathname?.includes(path));

  useEffect(() => {
    context.onOpenChange(false);
  }, [pathname]);

  return (
    <>
      <MenuItemWrapper active={isActive}>
        <button
          className="flex flex-1 items-center"
          ref={refs.setReference}
          {...getReferenceProps()}
        >
          {children}
        </button>
      </MenuItemWrapper>

      {isOpen && (
        <div
          ref={refs.setFloating}
          style={floatingStyles}
          {...getFloatingProps()}
        >
          <Services />
        </div>
      )}
    </>
  );
}
