import Appear from "@/components/Custom/Appear";

export default function Resources() {
    return (
        <Appear>
            <section id="resources"
                     className="flex flex-col justify-start items-center gap-10 px-2 py-10 lg:py-10 lg:px-20">
                <div className="h-full w-full flex flex-col gap-4">
                    <h2 className="text-4xl font-black text-primary">Resources & Articles</h2>
                    <p className="text-gray-600 w-full">
                        Explore our collection of expert-written guides, insightful case studies, and
                        practical resources designed to help vendors, manufacturers, and buyers thrive
                        on DaKapda. From onboarding tips to success stories, we aim to equip you with
                        the tools and knowledge needed to streamline your business and scale with
                        confidence. Whether you’re a first-time vendor or an experienced supplier,
                        these resources will guide you every step of the way.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                        <article className="border rounded-2xl p-6 bg-gray-50">
                            <span className="text-primary text-sm font-semibold">Guide</span>
                            <h3 className="font-semibold mt-2 text-lg">Vendor Onboarding Checklist</h3>
                            <p className="text-gray-600 text-sm mt-2">
                                A detailed 12-point checklist to help you create a verified, professional
                                profile on DaKapda. Learn how to set up your business page, showcase your
                                catalog, and optimize your profile so it ranks higher in search results.
                                This step-by-step guide also shares tips on building trust with buyers,
                                responding to RFQs quickly, and making your first deals faster.
                            </p>
                        </article>

                        <article className="border rounded-2xl p-6 bg-gray-50">
                            <span className="text-primary text-sm font-semibold">Case Study</span>
                            <h3 className="font-semibold mt-2 text-lg">How A Kolkata Workshop Tripled Orders</h3>
                            <p className="text-gray-600 text-sm mt-2">
                                Dakshin Apparel Works, a mid-sized Kolkata-based workshop, leveraged
                                DaKapda’s vendor network to discover high-quality suppliers, streamline
                                communication, and reduce lead times by 18%. Within six months, the workshop
                                not only cut costs but also tripled its incoming orders by improving
                                transparency and trust with buyers. This case study outlines their journey
                                and the actionable strategies they applied that any vendor can replicate.
                            </p>
                        </article>

                        <article className="border rounded-2xl p-6 bg-gray-50">
                            <span className="text-primary text-sm font-semibold">Insight</span>
                            <h3 className="font-semibold mt-2 text-lg">5 Common Mistakes New Vendors Make</h3>
                            <p className="text-gray-600 text-sm mt-2">
                                Starting out can be overwhelming. This article highlights the five most
                                frequent mistakes new vendors encounter—ranging from incomplete profiles and
                                lack of catalog clarity to delayed communication with buyers. We provide
                                practical solutions to avoid these pitfalls and set yourself up for long-term
                                success on the platform.
                            </p>
                        </article>

                        <article className="border rounded-2xl p-6 bg-gray-50">
                            <span className="text-primary text-sm font-semibold">Tutorial</span>
                            <h3 className="font-semibold mt-2 text-lg">Maximizing RFQ Responses</h3>
                            <p className="text-gray-600 text-sm mt-2">
                                Learn how to respond to Request For Quotations (RFQs) effectively and
                                professionally. This tutorial covers best practices such as customizing
                                responses, highlighting your USP, and providing clear timelines. Following
                                these techniques not only increases your chances of winning deals but also
                                builds lasting relationships with trusted buyers.
                            </p>
                        </article>
                    </div>
                </div>
            </section>
        </Appear>
    );
}
