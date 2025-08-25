import type {Metadata} from "next";
import {Montserrat} from "next/font/google";
import "./globals.css";
import "./custom.css";

//Components
import Top_banner from "@/components/header/top_banner";
import Navbar from "@/components/header/navbar";
import Footer from "@/components/footer/footer";
// import Test from "@/components/Custom/test";
import CustomScrollbar from "@/components/Custom/scroll";

// ✅ Import Montserrat with all weights you need
const montserrat = Montserrat({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"], // add more weights if needed
    variable: "--font-montserrat", // so you can use it in Tailwind
});

export const metadata: Metadata = {
    title: "Da-Kapda",
    description: "India's leading B2B platform for fashion and apparel",
    keywords: ["fashion", "apparel", "B2B", "India", "Da-Kapda"],
    authors: [{name: "Da-Kapda Team", url: "https://da-kapda.com"}],
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={montserrat.variable}>
        <body className="font-sans debug-screens">
        <header className="fixed top-0 left-0 w-[100%] z-50">
            <Top_banner/>
            <Navbar/>
        </header>

        <div className="mt-25">{children}</div>

        <footer>
            <Footer/>
            {/*<div className="text-center p-4 bg-gray-200">*/}
            {/*    <p className="text-sm text-gray-600">*/}
            {/*        © 2025 Da-Kapda. All rights reserved.*/}
            {/*    </p>*/}
            {/*</div>*/}
        </footer>
        <CustomScrollbar/>
        </body>
        </html>
    );
}
