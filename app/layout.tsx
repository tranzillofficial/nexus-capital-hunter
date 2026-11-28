import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "NEXUS | Capital Hunter", description: "A transparent dashboard for tracking rewards, faucet opportunities and capital accumulation." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
