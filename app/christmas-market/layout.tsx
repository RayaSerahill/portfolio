import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Christmas Market | Raya Serahill",
  description:
    "Custom necklaces and collars by Raya Serahill: your text, a symbol, or both, with a material of your own choosing for every part.",
  openGraph: {
    title: "Raya Serahill at the Christmas Market",
    description:
      "Custom necklaces and collars with your text, a symbol, or both, and a material of your own choosing for every part.",
    images: ["https://serahill.net/img/lizzer.png"],
  },
  other: {
    "theme-color": "#ec7fa6",
  },
};

export default function ChristmasMarketLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
