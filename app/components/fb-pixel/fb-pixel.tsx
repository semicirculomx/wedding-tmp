"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useState } from "react";
import * as pixel from "./lib";
import { useCookies } from "react-cookie";

const FacebookPixel = () => {
  const [cookies] = useCookies(["cookiesconsented"]);
  const isConsented = cookies.cookiesconsented;

  const [loaded, setLoaded] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!loaded || !isConsented) return;

    pixel.pageview();
  }, [pathname, cookies, loaded]);

  return isConsented ? (
    <Script
      id="fb-pixel"
      src="/scripts/pixel.js"
      strategy="afterInteractive"
      onLoad={() => setLoaded(true)}
      data-pixel-id={pixel.FB_PIXEL_ID}
    />
  ) : (
    false
  );
};

export default FacebookPixel;
