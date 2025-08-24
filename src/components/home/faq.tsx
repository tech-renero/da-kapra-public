export default function FAQ() {
  const faqs = [
    {
      q: "Is ₹499/year enough to access the platform?",
      a: "Yes. The Starter plan at ₹499/year includes verified profile, discovery, messaging, and RFQs.",
    },
    {
      q: "Is DaKapda only for apparel?",
      a: "Our initial focus is apparel & textiles. Adjacent categories will be added gradually.",
    },
    {
      q: "How are vendors verified?",
      a: "We review GSTIN, address, and optional certifications. Verified badges improve ranking and trust.",
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes. Cancel renewal from your billing page. Access lasts through the paid period.",
    },
  ];

  return (
    <section id="faq" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map((f, i) => (
            <div key={i}>
              <h3 className="font-semibold">{f.q}</h3>
              <p className="text-gray-600">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
