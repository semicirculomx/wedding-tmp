import CookiesConsent from "@components/core/cookies-consent";
import Footer from "@components/footer/footer";
import Header from "@components/header/header";
import convertToPlainObject from "@utils/convert-to-plain-object";
import { client } from "tina/__generated__/databaseClient";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const footerData = await client.queries.footer({
    relativePath: "footer.md",
  });

  const footerProps = convertToPlainObject(footerData);

  return (
    <>
      <Header />
      {children}
      <Footer {...footerProps} />
      <CookiesConsent />
    </>
  );
}
