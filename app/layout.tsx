import type { Metadata } from "next";
import ClientLayout from "@/components/ClientLayout";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://porfolio-phi-dusky.vercel.app"),
  title: {
    default: "Fewzan Abdulkerim — Full-Stack & Blockchain Engineer",
    template: "%s | Fewzan Abdulkerim",
  },
  description:
    "Full-stack developer and blockchain engineer based in Addis Ababa, Ethiopia. Co-founder of AllCan. Built Nebula — a Rust blockchain from scratch. Open to remote roles.",
  keywords: [
    "Full Stack Developer",
    "Blockchain Engineer",
    "NestJS Developer",
    "Rust Developer",
    "Next.js Developer",
    "Software Engineer Ethiopia",
    "Remote Developer",
    "Addis Ababa Developer",
    "Fewzan Abdulkerim",
  ],
  authors: [{ name: "Fewzan Abdulkerim" }],
  creator: "Fewzan Abdulkerim",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://porfolio-phi-dusky.vercel.app",
    siteName: "Fewzan Abdulkerim Portfolio",
    title: "Fewzan Abdulkerim — Full-Stack & Blockchain Engineer",
    description:
      "Full-stack developer and blockchain engineer based in Addis Ababa, Ethiopia. Built a Rust blockchain from scratch. Open to remote roles.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Fewzan Abdulkerim — Full-Stack & Blockchain Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fewzan Abdulkerim — Full-Stack & Blockchain Engineer",
    description:
      "Full-stack developer and blockchain engineer based in Addis Ababa, Ethiopia.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
