"use client";
import Image from "next/image";
import Link from "next/link";
import {useEffect, useState} from "react";
import {Menu, X} from "lucide-react";
import Appear from "../Custom/Appear";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 0);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    return (
        <>
            <nav
                className={`h-15 w-full fixed top-10 z-50 transition-all duration-300 ease-in-out ${
                    isScrolled
                        ? "bg-white shadow-md backdrop-blur-md"
                        : "bg-white shadow-none"
                }`}
            >
                <div className="h-15 w-full flex justify-around items-center px-2">
                    <div className="h-15 w-[33.33%] flex justify-start items-center">
                        <Link href="/">
                            {/* Logo */}
                            <Image
                                src="/logo.svg"
                                alt="Da-Kapda Logo"
                                width={120}
                                height={70}
                                className="object-contain"
                            />{" "}
                        </Link>
                    </div>
                    <div className="h-15 w-[33.33%] flex justify-center items-center">
                        {/* Search Bar */}
                        <input
                            className="hidden lg:block w-full h-8 bg-gray-300 text-center rounded-sm font-bold text-white"
                            type="text"
                            placeholder="Search"
                        />
                    </div>
                    <div className="h-15 w-[33.33%] flex justify-end items-center ">
                        {/* Desktop Links */}{" "}
                        <div className="hidden lg:block space-x-4 font-bold text-primary">
                            <Link href="/" className="hover:underline">
                                Home
                            </Link>
                            <Link href="/about" className="hover:underline">
                                About
                            </Link>
                            <Link href="/products" className="hover:underline">
                                Products
                            </Link>
                            <Link href="/contact" className="hover:underline">
                                Contact
                            </Link>
                        </div>
                        {/* Mobile Menu Button */}
                        <div className="lg:hidden flex justify-center items-center">
                            <button
                                className="flex font-bold text-primary"
                                onClick={() => setMenuOpen(!menuOpen)}
                            >
                                {menuOpen ? (
                                    <>
                                        <span>CLOSE</span>
                                        <X size={24}/>
                                    </>
                                ) : (
                                    <>
                                        <span>MENU</span>
                                        <Menu size={24}/>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
            {/* Mobile Drawer */}
            <div
                className={`fixed top-25 right-0 h-full w-3/4 bg-primary text-white transform transition-transform duration-300 z-40 ${
                    menuOpen ? "translate-x-0" : "translate-x-full"
                }`}
            >
                <div className="flex flex-col p-6 space-y-6 font-bold text-lg">
                    {/* Search inside drawer */}
                    <Appear className="mb-4">
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full px-4 py-2 rounded-md text-primary bg-white"
                        />
                    </Appear>
                    <Appear className="flex flex-col">
                        <Link href="/" onClick={() => setMenuOpen(false)}>
                            Home
                        </Link>
                    </Appear>
                    <Appear className="flex flex-col">
                        <Link href="/about" onClick={() => setMenuOpen(false)}>
                            About
                        </Link>
                    </Appear>
                    <Appear className="flex flex-col">
                        <Link href="/products" onClick={() => setMenuOpen(false)}>
                            Products
                        </Link>
                    </Appear>
                    <Appear className="flex flex-col">
                        <Link href="/contact" onClick={() => setMenuOpen(false)}>
                            Contact
                        </Link>
                    </Appear>
                </div>
            </div>
        </>
    );
}
