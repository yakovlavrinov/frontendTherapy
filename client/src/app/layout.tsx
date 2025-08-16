import Footer from "../components/Footer/Footer";
import Header from "../components/Header/Header";
import "../styles/reset.css";
import "../styles/globals.scss";

import { inter } from "./fonts";
import { Providers } from "./Providers";

export const metadata = {
  title: "frontendTherapy",
  description: "...",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={inter.variable} suppressHydrationWarning>
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
