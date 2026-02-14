import Button from "@components/core/button";
import Link from "next/link";
import Logo from "./icons/logo";
import MenuItem from "./menu-item";
import MenuPanelButton from "./menu-panel-button";

export default function HeaderDesktop() {
  return (
    <div className="max-desktop:hidden">
      <div className="border-b border-primary/10">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/">
            <Logo className="h-4" />
          </Link>
          <menu className="flex items-center justify-center gap-6 text-center font-body text-body-m">
            <MenuItem href="/la-firma">La firma</MenuItem>
            <MenuPanelButton popupId="menu-services">
              {" "}
              Servicios +{" "}
            </MenuPanelButton>
            {/* <MenuItem href="/formacion">Formación</MenuItem> */}
            <MenuItem href="/portfolio">Portfolio</MenuItem>
            <MenuItem href="/magazine">Magazine</MenuItem>
          </menu>
          <Button as="a" href="/contacto">
            ¿Hablamos?
          </Button>
        </div>
      </div>
    </div>
  );
}
