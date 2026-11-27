import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { ContextProvider } from "./Context/Provider";
import Header from "@/components/Layouts/Header";
import Footer from "@/components/Layouts/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wexler McGill",
  description: "Albuquerque Personal Injury Attorneys",
  icons: {
    icon: "/assets/Icon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
    <body className="min-h-full flex flex-col">
      <ContextProvider>
        <Header/>
      {children}
      <Footer/>
      </ContextProvider>
      </body>
    </html>
  );
}
