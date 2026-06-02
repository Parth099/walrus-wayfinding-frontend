import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { FindMyRoomProvider } from "@/providers/find-my-room-provider";
import { FindMyRoomShell } from "@/components/find-my-room-shell";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "FindMyRoom",
    description: "Find conference rooms from office entrance QR codes.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
            <body>
                <FindMyRoomProvider>
                    <FindMyRoomShell>{children}</FindMyRoomShell>
                </FindMyRoomProvider>
            </body>
        </html>
    );
}
