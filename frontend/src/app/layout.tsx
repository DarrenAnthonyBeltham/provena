import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "@solana/wallet-adapter-react-ui/styles.css"; 

import Navbar from "@/components/Navbar";
import { WalletContextProvider } from "@/components/WalletContextProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Provena Supply Chain",
  description: "Blockchain-powered supply chain tracking",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased bg-gray-900 text-white min-h-screen flex flex-col`}>
        <WalletContextProvider>
            <Navbar />
            <div className="flex-grow w-full max-w-7xl mx-auto p-6 md:p-10">
              {children}
            </div>
        </WalletContextProvider>
      </body>
    </html>
  );
}