"use client";
import {useState} from "react";
import {Mail, Facebook, Twitter, Linkedin, Instagram} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    const [email, setEmail] = useState("");

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Subscribed:", email);
        setEmail("");
    };

    return (
        <footer className="bg-gray-900 text-gray-300 py-12">
            <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-4 gap-8">
                {/* Brand Section */}
                <div className="col-span-1 md:col-span-2">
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
                    <p className="mt-2 text-gray-400 max-w-md">
                        India’s trusted B2B apparel & textile marketplace.
                        Discover vendors, exchange RFQs, and grow your wholesale network with ease.
                    </p>

                    {/* Social Media */}
                    <div className="flex gap-4 mt-4">
                        <a href="#" className="hover:text-white"><Facebook size={20}/></a>
                        <a href="#" className="hover:text-white"><Twitter size={20}/></a>
                        <a href="#" className="hover:text-white"><Linkedin size={20}/></a>
                        <a href="#" className="hover:text-white"><Instagram size={20}/></a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-white font-semibold mb-3">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#hero" className="hover:text-white">Home</a></li>
                        <li><a href="#process" className="hover:text-white">Process</a></li>
                        <li><a href="#demo" className="hover:text-white">Try demo</a></li>
                        <li><a href="#about" className="hover:text-white">About</a></li>
                        <li><a href="#resources" className="hover:text-white">Resources</a></li>
                        <li><a href="#faq" className="hover:text-white">FAQ</a></li>
                        <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
                    </ul>
                </div>

                {/* Email Subscription */}
                <div>
                    <h3 className="text-white font-semibold mb-3">Subscribe</h3>
                    <p className="text-sm text-gray-400 mb-3">
                        Get the latest updates, guides, and insights from DaKapda.
                    </p>
                    <form onSubmit={handleSubscribe}
                          className="flex items-center bg-gray-800 rounded-lg overflow-hidden">
                        <Mail className="ml-3 text-gray-400" size={18}/>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="Enter your email"
                            className="w-full bg-gray-800 text-gray-200 px-3 py-2 text-sm focus:outline-none"
                        />
                        <button
                            type="submit"
                            className="bg-primary text-white px-4 py-2 text-sm font-medium hover:bg-primary/90 transition"
                        >
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} DaKapda. All rights reserved.
            </div>
        </footer>
    );
}
