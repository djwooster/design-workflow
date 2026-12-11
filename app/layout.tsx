import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Sidebar } from "@/components/layout/sidebar";
import { MotionProvider } from "@/components/ui/motion";
import { CURRENT_CLASS_ID, PRODUCT_NAME } from "@/lib/config";
import { getClass } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: PRODUCT_NAME, template: `%s · ${PRODUCT_NAME}` },
  description: "Understand how your class is doing, who needs attention, and what to reteach.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const classInfo = await getClass(CURRENT_CLASS_ID);
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-bg text-body text-text-primary">
        <MotionProvider>
          <Sidebar classInfo={classInfo} />
          <main className="pl-sidebar">{children}</main>
        </MotionProvider>
      </body>
    </html>
  );
}
