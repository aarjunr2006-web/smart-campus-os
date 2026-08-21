import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

export const metadata: Metadata = {
  title: "CampuSync - Smart Campus Operating System",
  description: "Unified Smart Campus Operating System featuring Geo-fenced QR Attendance, Academic Hub, Civic-Tech Grievances, Canteen Pre-Orders, and Events Hub.",
  keywords: ["CampuSync", "Smart Campus", "Geo-Fenced Attendance", "Campus ERP", "University OS"],
  authors: [{ name: "CampuSync Engineering Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased selection:bg-brand-500 selection:text-white relative bg-slate-950 text-slate-100">
        
        {/* Full-Page Fixed Background Image Container */}
        <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
          <img
            src="https://m.media-amazon.com/images/I/81EYOTDLVbL._AC_UF894,1000_QL80_.jpg"
            alt="Campus Operating System Background"
            className="w-full h-full object-cover object-center"
          />
          {/* Translucent Theme Overlay for Readability */}
          <div className="absolute inset-0 bg-slate-950/65 dark:bg-slate-950/75 backdrop-blur-[2px]" />
        </div>

        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
