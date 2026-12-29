import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import PriceTicker from "./components/PriceTricker";
import Footer from "./components/Footer";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: {
    default: "বাজার দর | Bazar Dor",
    template: "%s | বাজার দর",
  },
  description:
    "প্রয়োজনীয় পণ্যের দাম এক নজরে — চাল, ডাল, তেল, সবজি ও মাছের আজকের বাজারদর।",
  icons: {
    icon: "/logo-icon.png",
  },
};

const toasterStyle = {
  borderRadius: "14px",
  background: "#123f28",
  color: "#f4f8f5",
  fontSize: "14px",
  fontWeight: 600,
  boxShadow: "0 18px 40px -24px rgba(18, 63, 40, 0.7)",
  padding: "12px 16px",
} as const;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <PriceTicker />
          <div className="flex-1">{children}</div>
          <Footer />
        </div>

        <Toaster
          position="top-center"
          toastOptions={{
            style: toasterStyle,
            success: {
              iconTheme: {
                primary: "#4ade80",
                secondary: "#123f28",
              },
            },
            error: {
              iconTheme: {
                primary: "#f87171",
                secondary: "#123f28",
              },
            },
          }}
        />
      </body>
    </html>
  );
}
