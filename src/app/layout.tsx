import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  title: "Da-Kapda",
  description: "India's leading B2B platform for fashion and apparel",
  keywords: ["fashion", "apparel", "B2B", "India", "Da-Kapda"],
  authors: [{ name: "Da-Kapda Team", url: "https://da-kapda.com" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="fixed top-0 left-0 w-full z-50">
          <div className="banner h-[5vh] max-w-full bg-gradient-to-r from-primary to-purple-500 text-white flex items-center justify-between px-4">
            <div className="language">
              <select className="bg-transparent border-none text-white  ">
                <option className="text-black" value="en">
                  English
                </option>
                <option className="text-black" value="hi">
                  Hindi
                </option>
                <option className="text-black" value="bn">
                  Bengali
                </option>
              </select>
            </div>
            <span className="text-sm font-bold invisible md:visible">
              Free Shipping on orders over ₹5000
            </span>
            <div className="flex items-center space-x-4 font-bold">
              <a href="/login" className="text-white hover:underline">
                Login
              </a>
              <span className="text-white">|</span>
              <a href="/register" className="text-white hover:underline font-bold">
                Register
              </a>
            </div>
            {/* // navigation*/}
          </div>
          <Navbar />
        </header>
        {children}
        <footer>
          <div className="text-center p-4 bg-gray-200">
            <p className="text-sm text-gray-600">
              © 2023 Da-Kapda. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
