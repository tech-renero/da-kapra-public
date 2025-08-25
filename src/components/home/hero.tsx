"use client";
import {Button} from "../ui/button";
import useScrollReveal from "../Custom/scrollreveal";
import Card from "../Custom/card";
import Appear from "../Custom/Appear";
import Image from "next/image";

export default function Hero() {
    useScrollReveal();
    return (

        <Appear>
            <main id="hero"
                  className="w-full h-full bg-transparent flex items-stretch gap-10 px-2 py-10 lg:py-10 lg:px-20">
                {/* Left side */}
                <div className="w-full flex flex-col justify-start items-start gap-4">
                  <span
                      className="bg-primary text-xs font-black text-white border-2 border-dotted border-white rounded-3xl p-2">
                      B2B network for apparel & textiles • ₹499/year
                  </span>

                    <h1 className="text-4xl lg:text-7xl font-black outline-text lg:leading-18 leading-10 flex flex-col">
                        Connect with verified vendors and suppliers.
                        <span className="text-primary outline-text2">
                          Grow your wholesale network.
                      </span>
                    </h1>

                    <div className="w-full">
                        <p className="text-sm text-gray-700 text-justify leading-6">
                            DaKapda brings vendors, manufacturers, and distributors together
                            on a trusted B2B network designed for growth. Here, businesses can
                            easily discover new partners, exchange RFQs, negotiate opportunities,
                            and close deals—all within one secure and organized inbox. By simplifying
                            communication and streamlining collaboration, DaKapda empowers companies
                            to expand their network, strengthen supplier relationships, and unlock new
                            business possibilities.
                        </p>
                    </div>

                    <div className="w-full flex lg:justify-start justify-center items-center">
                        <Button
                            className="bg-primary text-white hover:bg-primary/90 rounded-full px-6 py-3 font-semibold">
                            Get Started
                        </Button>
                        <Button
                            className="ml-4 bg-white text-primary border-2 border-primary hover:bg-primary/10 rounded-full px-6 py-3 font-semibold">
                            Learn More
                        </Button>
                    </div>

                    <div className="w-full grid lg:grid-cols-3 grid-cols-3 gap-4">
                        <Card label="" title="10,000+" description="Listed SKU's"/>
                        <Card label="" title="1,500+" description="active vendors"/>
                        <Card label="" title="48 hrs" description="avg. RFQ response"/>
                    </div>
                </div>

                {/* Right side */}
                <div className="relative w-[40%] hidden lg:block rounded-2xl overflow-hidden">
                    <Image
                        src="https://images.pexels.com/photos/1379636/pexels-photo-1379636.jpeg"
                        alt="hero"
                        fill
                        className="object-cover"
                    />
                </div>
            </main>

        </Appear>
    );
}
