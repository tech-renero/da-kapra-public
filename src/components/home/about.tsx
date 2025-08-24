export default function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">About DaKapda</h2>
        <p className="text-gray-600 max-w-2xl mb-8">
          We’re on a mission to make sourcing simple and trustworthy for India’s
          apparel & textile ecosystem.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="border rounded-2xl p-6 bg-gray-50">
            <h3 className="font-semibold">What we believe</h3>
            <ul className="list-disc ml-5 text-gray-600 text-sm mt-2 space-y-1">
              <li>Built in India, for Indian supply chains</li>
              <li>Privacy-first communication</li>
              <li>Transparent, simple pricing</li>
            </ul>
          </div>
          <div className="border rounded-2xl p-6 bg-gray-50">
            <h3 className="font-semibold">Roadmap</h3>
            <ul className="list-disc ml-5 text-gray-600 text-sm mt-2 space-y-1">
              <li>Q1: Logistics integrations</li>
              <li>Q2: Ratings & reviews</li>
              <li>Q3: Analytics dashboard & API</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
