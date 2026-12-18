import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Sidemenu } from "./components/Sidemenu/Sidemenu";
import clsx from "clsx";
import { MainHeader } from "./components/MainHeader/MainHeader";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, baseOpenGraph } from "./lib/site";

const inter = Inter({ subsets: ["latin"] });
const poppins = Poppins({ subsets: ["latin"], weight: '400' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s | ${SITE_NAME}`,
    default: SITE_NAME,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    ...baseOpenGraph,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={clsx(inter.className, poppins.className, "min-h-screen")}>
        <Providers>
          <Sidemenu />
          <div className="w-full overflow-x-clip">
            <MainHeader />
            <main>{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
