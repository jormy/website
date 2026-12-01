import Navbar from "@/components/navbar/Navbar";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Snow from "@/components/Snow";

export const metadata: Metadata = {
  title: "jorm",
  description: "a corner of the internet for jorm <3",
};

const sfPro = localFont({
  src: "../../public/fonts/SF-Pro.ttf",
  variable: "--font-sf-pro",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black-950 absolute inset-0 min-h-screen w-full overflow-auto">
        <Snow />
        <div className="mesh-bg" aria-hidden="true" />
        <div
          className={`${sfPro.className} text-black-200 mx-auto flex min-h-screen w-full max-w-4xl flex-col px-8 py-10`}
        >
          <Navbar />
          <div className="grow py-16 sm:py-24">{children}</div>
        </div>
      </body>
    </html>
  );
}
