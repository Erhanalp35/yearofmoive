import type { Metadata } from "next";
import { headers } from "next/headers";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"] });
const sans = Manrope({ variable: "--font-sans", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const incoming = await headers();
  const host = incoming.get("x-forwarded-host") ?? incoming.get("host") ?? "localhost:3000";
  const protocol = incoming.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);
  return {
    metadataBase: base,
    title: "Frame of the Year — Movie of the Year",
    description: "A cinematic celebration of the one film that defined the year.",
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    openGraph: { title:"Movie of the Year", description:"One film. One year. A story that stayed with us.", images:[{url:"/og.png",width:1680,height:945,alt:"Movie of the Year — Frame of the Year"}] },
    twitter: { card:"summary_large_image", title:"Movie of the Year", description:"One film. One year. A story that stayed with us.", images:["/og.png"] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body className={`${display.variable} ${sans.variable}`}>{children}</body></html>;
}
