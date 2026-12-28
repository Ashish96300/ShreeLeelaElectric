import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "SHREE LEELA | Engineering Construction & Works",
    template: "%s | SHREE LEELA",
  },
  description:
    "SHREE LEELA is an electrical infrastructure and engineering construction company based in Khandwa, Madhya Pradesh, India.",
};

export default function RootLayout({ children }: Readonly<LayoutProps<"/">>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
