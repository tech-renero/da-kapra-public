"use client";
import { Button } from "../ui/button";
import useScrollReveal from "../Custom/scrollreveal";
import Card from "../Custom/card";
import Appear from "../Custom/Appear";
import Image from "next/image";
export default function Hero() {
  useScrollReveal();
  return (
    <>
      <Appear>
        <main className="h-full w-full bg-white flex justify-center items-center py-5 lg:px-8 px-2">
          <div className="hero-main h-full w-full flex flex-col justify-start items-start gap-3 lg:pr-20">
            <span className="bg-primary text-xs font-black text-white border-2 border-dotted border-white rounded-3xl p-2">
              B2B network for apparel & textiles • ₹499/year
            </span>
            <h1 className="text-5xl font-black outline-text">
              Connect with verified vendors and suppliers.
              <br />
              <span className="text-primary outline-text2">
                Grow your wholesale network.
              </span>
            </h1>
            <p className="text-sm text-gray-700 text-justify">
              DaKapda brings vendors, manufacturers, and distributors together
              on a trusted B2B network designed for growth. Here, businesses can
              easily discover new partners, exchange RFQs, negotiate
              opportunities, and close deals—all within one secure and organized
              inbox. By simplifying communication and streamlining
              collaboration, DaKapda empowers companies to expand their network,
              strengthen supplier relationships, and unlock new business
              possibilities.
            </p>
            <div className="w-full mt-2 flex lg:justify-start justify-center items-center">
              <Button className="bg-primary text-white hover:bg-primary/90 rounded-full px-6 py-3 font-semibold">
                Get Started
              </Button>
              <Button className="ml-4 bg-white text-primary border-2 border-primary hover:bg-primary/10 rounded-full px-6 py-3 font-semibold">
                Learn More
              </Button>
            </div>
            <div className="w-full grid lg:grid-cols-3 grid-cols-3 gap-4">
              <Card label="" title="10,000+" description="Listed SKU's" />
              <Card label="" title="1,500+" description="active vendors" />
              <Card label="" title="48 hrs" description="avg. RFQ response" />
            </div>
          </div>
          <div className="hero-image h-[100%] w-[40%] hidden lg:block">
            <div className="h-full w-full flex justify-end items-center">
              <Image
                src="https://images.pexels.com/photos/1379636/pexels-photo-1379636.jpeg"
                alt="hero"
                className="h-full w-full object-contain rounded-2xl shadow-lg"
              ></Image>
            </div>
          </div>
        </main>
      </Appear>
    </>
  );
}
