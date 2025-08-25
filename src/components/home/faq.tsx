"use client";
import {useState} from "react";
import Appear from "@/components/Custom/Appear";

export default function FAQ() {
    const faqs = [
        {
            q: "Is ₹499/year enough to access the platform?",
            a: "Yes. Our Starter plan at just ₹499/year gives you access to all the essentials, including a verified business profile, discovery on the marketplace, secure messaging, and the ability to send and receive RFQs (Request for Quotations). It’s designed for small vendors and buyers who want an affordable entry point into India’s trusted B2B apparel and textile sourcing network.",
        },
        {
            q: "Is DaKapda only for apparel?",
            a: "Currently, our core focus is on apparel and textiles—covering fabrics, garments, and accessories. However, as the platform grows, we are gradually expanding into adjacent wholesale categories to serve India’s wider supply chain ecosystem. Our long-term vision is to become the go-to B2B sourcing platform across multiple industries.",
        },
        {
            q: "How are vendors verified?",
            a: "We take trust very seriously. Every vendor is reviewed through GSTIN validation, address checks, and optional certifications such as OEKO-TEX or ISO. Verified vendors receive a trust badge, which improves visibility, boosts credibility with buyers, and helps them rank higher in search results. This verification system ensures safe and transparent wholesale sourcing.",
        },
        {
            q: "Can I cancel anytime?",
            a: "Yes, DaKapda offers flexibility. You can cancel your subscription renewal anytime from your billing page, and you will still retain full access to the platform until the end of your paid subscription period. There are no hidden fees or lock-ins—our goal is to keep sourcing simple and fair.",
        },
        {
            q: "How does DaKapda help buyers?",
            a: "Buyers benefit from quick discovery of verified vendors, access to reliable wholesale catalogs, and the ability to send RFQs in minutes. Our secure communication tools ensure buyers can negotiate directly with suppliers while maintaining privacy and professionalism.",
        },
        {
            q: "How does DaKapda help vendors?",
            a: "Vendors gain visibility in front of verified buyers, faster lead generation through RFQs, and the tools to showcase their catalogs effectively. With features like vendor badges, profile optimization, and analytics (coming soon), suppliers can expand their reach, reduce dependency on middlemen, and increase sales directly on the platform.",
        },
        {
            q: "What payment methods are supported?",
            a: "We support multiple payment options including UPI, net banking, debit/credit cards, and wallet integrations for subscriptions. For deals and transactions between buyers and vendors, we are working on introducing secure escrow payments and buyer protection features to ensure fairness for both sides.",
        },
        {
            q: "Is DaKapda suitable for small workshops?",
            a: "Absolutely. DaKapda is built for everyone—from small-scale weavers and workshops in Tiruppur and Surat to large manufacturers in Delhi, Mumbai, and Kolkata. Our affordable plans and easy onboarding process make it possible for businesses of every size to grow in India’s wholesale textile marketplace.",
        },
        {
            q: "Does DaKapda provide logistics support?",
            a: "Yes, logistics integrations are part of our product roadmap. Soon, vendors and buyers will be able to track shipments directly from within the platform, simplifying the end-to-end sourcing process. This feature will help reduce lead times and improve supply chain transparency.",
        },
    ];

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <Appear>
            <section id="faq" className="px-2 py-10 lg:py-10 lg:px-20">
                <div className="w-full mx-auto px-4 flex flex-col gap-4">
                    <h2 className="text-4xl font-bold mb-6 text-primary">Frequently Asked Questions</h2>
                    <p className="text-gray-600 w-full text-justify">
                        Here are some of the most common questions about DaKapda’s
                        <strong> B2B apparel & textile marketplace</strong>.
                        Whether you are a buyer looking for trusted vendors or a supplier
                        wanting to grow your wholesale business, these answers will guide you.
                    </p>

                    <div className="space-y-4">
                        {faqs.map((f, i) => (
                            <div
                                key={i}
                                className="border rounded-xl p-4 bg-gray-50 shadow-sm transition-all"
                            >
                                <button
                                    onClick={() => toggleFAQ(i)}
                                    className="w-full flex justify-between items-center text-left font-semibold text-lg"
                                >
                                    {f.q}
                                    <span className="ml-2 text-primary">
                  {openIndex === i ? "−" : "+"}
                </span>
                                </button>
                                {openIndex === i && (
                                    <p className="text-gray-600 mt-3 text-sm">{f.a}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </Appear>
    );
}
