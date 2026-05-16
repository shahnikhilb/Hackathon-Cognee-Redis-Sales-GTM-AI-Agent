import type { Metadata } from "next";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Moksha GTM Copilot",
  description: "AI-powered GTM lead assist platform using Cognee and Redis"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen">
          <Sidebar />
          <div className="min-w-0 flex-1">
            <Topbar />
            <main className="px-4 py-6 lg:px-8">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}

