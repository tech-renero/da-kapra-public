//Components
import Hero from "@/components/home/hero";
import Process from "@/components/home/process";
// import Test from "@/components/Custom/test";
import Demo from "@/components/home/demo";
import Pricing from "@/components/home/pricing";
import Resources from "@/components/home/resources";
import About from "@/components/home/about";
import FAQ from "@/components/home/faq";
export default function Home() {
  return (
    <>
      <div>
        <div className="z-20">
          <Hero />
          <hr />
          <Process />
          <hr />
          <Demo />
          <hr />
          <Pricing />
          <hr />
          <Resources />
          <hr />
          <About />
          <hr />
          <FAQ />
        </div>
      </div>
    </>
  );
}
