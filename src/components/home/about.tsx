import Card from "../Custom/card";
import Appear from "@/components/Custom/Appear";

export default function About() {
    return (
        <Appear>
            <section id="about" className="bg-transparent gap-10 px-2 py-10 lg:py-10 lg:px-20">
                <div className="w-full mx-auto px-2 flex flex-col gap-4">
                    <h2 className="text-4xl font-black text-primary">About DaKapda</h2>
                    <p className="text-gray-600 w-full text-justify">
                        DaKapda is India’s trusted <strong>B2B apparel and textile marketplace</strong>,
                        built to make <strong>sourcing simple, transparent, and reliable</strong>.
                        We connect vendors, manufacturers, distributors, and buyers in one digital ecosystem,
                        helping them reduce costs, expand wholesale opportunities, and streamline their supply chains.
                        Our mission is to empower Indian businesses with tools to discover trusted partners,
                        exchange RFQs, and close deals—all in one secure platform.
                    </p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Card label={""} title={"What We Believe"}
                              description={" We believe that <strong>Indian textile supply chains</strong> should run on trust,\n" +
                                  "                            efficiency, and innovation. DaKapda was “Built in India, for India” to meet the\n" +
                                  "                            needs of small workshops, large exporters, and growing manufacturers alike."}>
                            <ul className="list-disc ml-5 text-gray-600 text-sm mt-3 space-y-1">
                                <li>Designed for Indian supply chains, with global standards</li>
                                <li>Privacy-first communication & secure sourcing</li>
                                <li>Simple and transparent wholesale pricing</li>
                            </ul>
                        </Card>
                        <Card label={""} title={"Our Roadmap"}
                              description={"DaKapda is constantly evolving to meet the demands of India’s\n" +
                                  "                            fast-growing <strong>wholesale apparel market</strong>.\n" +
                                  "                            Each quarter we introduce new features that make sourcing easier,\n" +
                                  "                            communication faster, and supply chain management smarter."}>
                            <ul className="list-disc ml-5 text-gray-600 text-sm mt-3 space-y-1">
                                <li><strong>Q1:</strong> Logistics & shipment tracking integrations</li>
                                <li><strong>Q2:</strong> Vendor ratings, buyer reviews & trust badges</li>
                                <li><strong>Q3:</strong> Analytics dashboards & API for manufacturers</li>
                                <li><strong>Q4:</strong> Expansion into international sourcing</li>
                            </ul>
                        </Card>
                        <Card label={""} title={"Our Mission"}
                              description={"Our mission is to digitize India’s <strong>textile and apparel sourcing industry</strong>,\n" +
                                  "                            making it accessible for businesses of all sizes. We aim to remove middlemen costs,\n" +
                                  "                            increase transparency, and create opportunities for manufacturers, suppliers,\n" +
                                  "                            and wholesalers across the country."}>

                        </Card>

                        <Card label={""} title={"Why Choose DaKapda"}
                              description={"                            Thousands of businesses choose DaKapda because we solve the real challenges of\n" +
                                  "                            <strong>wholesale sourcing</strong>. With faster onboarding, verified vendors, and\n" +
                                  "                            RFQ tools built for speed and trust, we make it easier to close deals and grow.\n" +
                                  "                            DaKapda is more than a marketplace—it’s your partner in building long-term supply chain\n" +
                                  "                            success."}>

                        </Card>

                        <Card label={""} title={"Impact and Future"}
                              description={"From small-scale weavers to leading garment exporters,\n" +
                                  "                            DaKapda is already transforming how <strong>wholesale textiles</strong> are sourced in\n" +
                                  "                            India.\n" +
                                  "                            Our future roadmap includes AI-driven sourcing recommendations,\n" +
                                  "                            sustainable supply certifications, and global expansion to showcase\n" +
                                  "                            India’s apparel industry on the world stage."}>

                        </Card>
                    </div>
                </div>
            </section>
        </Appear>
    );
}
