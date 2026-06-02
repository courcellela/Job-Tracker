import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: '--font-inter',
    display: 'swap',
});

const orbitron = Orbitron({
    subsets: ["latin"],
    variable: '--font-orbitron',
    display: 'swap',
    weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
    title: "CareerCanvas - AI-Powered Job Tracker",
    description: "Automate your job applications with AI-tailored resumes and intelligent tracking",
    keywords: ["job tracker", "resume builder", "AI resume", "job applications", "career management"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${inter.variable} ${orbitron.variable}`}>
            <body className="font-sans">
                <div className="grid-background fixed inset-0 -z-10" />
                {children}
            </body>
        </html>
    );
}
