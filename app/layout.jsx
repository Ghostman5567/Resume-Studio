import { Inter, Syne } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata = {
  title: "Resumé Studio — Build, parse, and tune your resume",
  description:
    "A focused workspace to build resumes manually, extract text from uploads, and check compatibility with applicant tracking workflows.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${syne.variable} min-h-screen antialiased`}>
        <Nav />
        <main className="relative min-h-[calc(100vh-5rem)] w-full">{children}</main>
      </body>
    </html>
  );
}
