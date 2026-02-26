import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Diamond Edge Cutting LLC | Specialist Demolition Contractor – UAE",
  description:
    "GCC's leading specialist demolition contractor. Robotic demolition, concrete cutting, strip-out and equipment rental. ISO certified. Dubai Municipality G+12 approved. Guinness World Record holder.",
  keywords: "demolition UAE, robotic demolition GCC, specialist demolition Dubai, concrete cutting UAE, Diamond Edge Cutting",
  openGraph: {
    title: "Diamond Edge Cutting LLC",
    description: "When getting it wrong is not an option. Specialist demolition for the GCC's most complex projects.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased" style={{ fontFamily: "'Inter', Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
