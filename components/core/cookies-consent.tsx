"use client";

import { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import Button from "./button";

export default function CookiesConsent() {
  const [isConfigured, setIsConfigured] = useState(true);

  const [cookies, setCookie] = useCookies([
    "cookiesconfigured",
    "cookiesconsented",
  ]);

  const handleAcceptCookies = () => {
    setCookie("cookiesconsented", true, { path: "/", maxAge: 31536000 });
    setCookie("cookiesconfigured", true, { path: "/", maxAge: 31536000 });
    setIsConfigured(true);
  };

  const handleRejectCookies = () => {
    setCookie("cookiesconsented", false, { path: "/", maxAge: 31536000 });
    setCookie("cookiesconfigured", true, { path: "/", maxAge: 31536000 });
    setIsConfigured(true);
  };

  useEffect(() => {
    if (!cookies.cookiesconfigured) {
      setIsConfigured(false);
    }
  });

  return !isConfigured ? (
    <div className="container fixed bottom-8 left-0 z-50 tablet:max-w-96">
      <div className="flex flex-col gap-4 rounded border border-primary/10 bg-beige-light px-4 pb-4 pt-5">
        <div className="font-body text-body-s font-normal text-primary">
          Eterna Prometida utiliza cookies para analizar de forma anónima y
          estadística el uso que haces de la web, mejorar los contenidos y tu
          experiencia de navegación. Para más información accede a la
          <a className="font-semibold" href="/politica-de-cookies">
            Política de Cookies
          </a>
          .
        </div>
        <div className="inline-flex items-center justify-start gap-2">
          <Button size="sm" variant="secondary" onClick={handleRejectCookies}>
            Rechazar
          </Button>
          <Button size="sm" onClick={handleAcceptCookies}>
            Aceptar
          </Button>
        </div>
      </div>
    </div>
  ) : null;
}
