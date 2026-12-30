import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DoggyDooLingo — Learn together",
  description: "Little lessons, happy pups, and new language adventures with friends.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
