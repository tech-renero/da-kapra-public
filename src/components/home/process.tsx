"use client";
import Card from "../Custom/card";
import useScrollReveal from "../Custom/scrollreveal";
import Appear from "../Custom/Appear";

export default function Process() {
    useScrollReveal();
    return (
        <>
            <main id="process"
                  className="h-full w-full flex justify-center items-center gap-10 px-2 py-10 lg:py-10 lg:px-20">
                <Appear>
                    <div className="w-full flex flex-col justify-start items-start gap-4">
                        <h2 className="text-4xl font-black text-primary outline-text">
                            How will we help
                            <span className="text-primary"> You?</span>
                        </h2>
                        <p className="text-sm text-gray-700 text-justify">
                            Built for speed and trust, DaKapda ensures you can complete your
                            onboarding in just a few minutes and immediately showcase your
                            products to the right audience. With an easy-to-use catalog
                            publishing system, your offerings become visible to a network of
                            verified buyers and reliable suppliers. From the moment you join,
                            you gain access to quality leads, meaningful opportunities, and a
                            secure environment designed to help your business grow faster,
                            stronger, and with complete confidence.
                        </p>
                        <div className="w-full grid lg:grid-cols-3 grid-cols-1 gap-6">
                            <Card
                                label="Step 1"
                                title="Create your vendor profile."
                                description="Add GST, company details, product categories, MOQs, serviceable regions, and lead time. Verified profiles rank higher in search."
                            >
                                <ul className="list-disc list-inside mt-2 text-sm text-gray-600">
                                    <li>Upload brand assets & certifications</li>
                                    <li>List top SKUs or capabilities</li>
                                    <li>Set communication preferences</li>
                                    <li>Verify your email address.</li>
                                </ul>
                            </Card>
                            <Card
                                label="Step 2"
                                title="Publish catalog & discovery"
                                description="Your products appear in the directory with smart tagging—buyers can filter by fabric, category, MOQ, region, or turnaround time."
                            >
                                <ul className="list-disc list-inside mt-2 text-sm text-gray-600">
                                    <li>Upload product images & details</li>
                                    <li>Set pricing & MOQ</li>
                                    <li>Tag with relevant keywords</li>
                                    <li>Update availability in real-time</li>
                                </ul>
                            </Card>

                            <Card
                                label="Step 3"
                                title="Chat & RFQs in one inbox"
                                description="Receive RFQs, attach tech packs, send quotes, and negotiate using our secure messenger with read receipts and file history."
                            >
                                <ul className="list-disc list-inside mt-2 text-sm text-gray-600">
                                    <li>Respond to RFQs quickly</li>
                                    <li>Share quotes & samples</li>
                                    <li>Negotiate terms securely</li>
                                    <li>Track message history</li>
                                </ul>
                            </Card>
                        </div>
                    </div>
                </Appear>
            </main>
        </>
    );
}
