import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import CustomCursor from "./components/CustomCursor";
import GlobalLoader from "./components/GlobalLoader";
import { LanguageProvider } from "./context/LanguageContext";
import LanguageSwitcher from "./components/LanguageSwitcher";
import TransitionContent from "./components/TransitionContent";
import "./components/orbit/key-navigation.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TEDxUNAND",
  description: "TedxUNAND Official Website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col cursor-none **:cursor-none">
        <LanguageProvider>
          <LanguageSwitcher />
          <TransitionContent>{children}</TransitionContent>
          <GlobalLoader />
        </LanguageProvider>
        <CustomCursor />
      </body>
    </html>
  );
}
