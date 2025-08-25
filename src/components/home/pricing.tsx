import Appear from "@/components/Custom/Appear";

export default function Pricing() {
    const plans = [
        {
            name: "Starter",
            price: "₹499/year",
            popular: false,
            description: "For freelancers & small workshops starting out.",
            features: [
                "Verified vendor profile",
                "5 product listings",
                "Basic messaging & RFQs",
                "Email support",
            ],
            cta: {text: "Choose Starter", href: "#signup", primary: true},
        },
        {
            name: "Growth",
            price: "₹1,999/year",
            popular: true,
            description: "For established vendors scaling to new regions.",
            features: [
                "Unlimited listings",
                "Priority directory ranking",
                "Team inbox (3 seats)",
                "RFQ templates & reminders",
                "Priority support",
            ],
            cta: {text: "Choose Growth", href: "#signup", primary: true},
        },
        {
            name: "Enterprise",
            price: "Custom",
            popular: false,
            description: "For groups/multi-factory operations needing control.",
            features: [
                "SSO & role permissions",
                "Bulk import & API access",
                "SLAs & dedicated manager",
                "Custom analytics & reports",
                "Enterprise-grade security",
            ],
            cta: {text: "Talk to Sales", href: "#contact", primary: false},
        },
    ];

    return (
        <Appear>
            <section id="pricing" className="bg-transparent gap-10 px-2 py-10 lg:py-10 lg:px-20">
                <div className="w-full flex flex-col mx-auto gap-4">
                    <div className="flex flex-col justify-center items-start">
                        <h2 className="text-4xl font-black outline-text">Simple <span
                            className="text-primary">Pricing</span></h2>
                        <p className="text-gray-600 mt-3 w-full mx-auto text-justify">
                            Start for just <strong>₹499/year</strong>. No hidden fees. Unlock
                            discovery, messaging, and RFQs. Optional add-ons for teams and
                            advanced analytics.
                        </p>
                    </div>

                    {/* Pricing Cards */}
                    <div
                        className="grid md:grid-cols-3 gap-8 shadow-2xl rounded-2xl bg-gradient-to-b from-white to-gray-300 ">
                        {plans.map((plan) => (
                            <div
                                key={plan.name}
                                className={`relative border rounded-2xl p-8 flex flex-col bg-gray-50 ${
                                    plan.popular ? "border-2 border-primary shadow-lg" : "border-gray-200"
                                }`}
                            >
                                {plan.popular && (
                                    <span
                                        className="absolute right-6 top-6 bg-primary text-white text-xs px-3 py-1 rounded-full font-bold">
                  Most Popular
                </span>
                                )}

                                <h3 className="text-xl font-semibold">{plan.name}</h3>
                                <p className="text-gray-500 text-sm mt-1">{plan.description}</p>
                                <p className="text-4xl font-bold mt-4">{plan.price}</p>

                                <ul className="mt-6 space-y-2 flex-1">
                                    {plan.features.map((f) => (
                                        <li key={f} className="flex items-center gap-2 text-gray-600 text-sm">
                                            <span className="text-primary font-bold">✔</span>
                                            {f}
                                        </li>
                                    ))}
                                </ul>

                                <a
                                    href={plan.cta.href}
                                    className={`mt-8 block text-center rounded-xl px-4 py-3 font-semibold ${
                                        plan.cta.primary
                                            ? "bg-primary text-white hover:opacity-90"
                                            : "border border-gray-400 text-gray-700 hover:bg-gray-100"
                                    }`}
                                >
                                    {plan.cta.text}
                                </a>
                            </div>
                        ))}
                    </div>

                    {/* Comparison Table */}
                    <div className="overflow-x-scroll">
                        <table className="w-full text-sm border-collapse overflow-x-scroll">
                            <thead>
                            <tr className="bg-gray-100 text-left">
                                <th className="p-3">Feature</th>
                                <th className="p-3">Starter</th>
                                <th className="p-3">Growth</th>
                                <th className="p-3">Enterprise</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr className="border-t">
                                <td className="p-3">Listings</td>
                                <td className="p-3">5</td>
                                <td className="p-3">Unlimited</td>
                                <td className="p-3">Unlimited</td>
                            </tr>
                            <tr className="border-t">
                                <td className="p-3">Team seats</td>
                                <td className="p-3">1</td>
                                <td className="p-3">3</td>
                                <td className="p-3">Custom</td>
                            </tr>
                            <tr className="border-t">
                                <td className="p-3">RFQ templates</td>
                                <td className="p-3">—</td>
                                <td className="p-3">✓</td>
                                <td className="p-3">✓</td>
                            </tr>
                            <tr className="border-t">
                                <td className="p-3">API access</td>
                                <td className="p-3">—</td>
                                <td className="p-3">—</td>
                                <td className="p-3">✓</td>
                            </tr>
                            <tr className="border-t">
                                <td className="p-3">Support</td>
                                <td className="p-3">Email</td>
                                <td className="p-3">Priority</td>
                                <td className="p-3">Dedicated</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </Appear>

    );
}
