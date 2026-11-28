import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "../Components/Header";
import Footer from "../Components/Footer";    
import { SessionProvider } from "next-auth/react";


const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: "Joseph Budu Larbi | Sacrament Meetings",
    template: "%s | Sacrament Meetings"
  },
  
  description: "A web application for managing sacrament meetings, including scheduling, speakers, and announcements.",
  metadataBase: "https://sacrament-meetings-pi-seven.vercel.app/"
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main>
          <SessionProvider>{children}</SessionProvider>
        </main>
        <Footer />
      </body>
    </html>
  );
}
