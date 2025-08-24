"use client";
// import { Button } from "@headlessui/react";
import useScrollReveal from "../Custom/scrollreveal";
import Appear from "./Appear";
export default function Test() {
  useScrollReveal();
  return (
    <>
      <div className="space-y-12 p-10">
        <div className="reveal bg-orange-500 text-white p-6 rounded-lg">
          I will fade + slide in when I enter the screen
        </div>
        <div className="reveal bg-blue-500 text-white p-6 rounded-lg">
          Me too! I animate when visible.
        </div>
        <Appear>
          <div className="reveal bg-green-500 text-white p-6 rounded-lg">
            Same here 🚀
          </div>
        </Appear>
        <div className="reveal bg-green-500 text-white p-6 rounded-lg">
          Same here 🚀
        </div>
      </div>
    </>
  );
}
