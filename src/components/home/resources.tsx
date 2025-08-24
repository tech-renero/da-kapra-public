export default function Resources() {
  return (
    <section id="resources" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">Resources & Articles</h2>
        <p className="text-gray-600 max-w-2xl mb-8">
          Guides to help vendors and buyers succeed on DaKapda.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <article className="border rounded-2xl p-6 bg-gray-50">
            <span className="text-primary text-sm font-semibold">Guide</span>
            <h3 className="font-semibold mt-2">Vendor Onboarding Checklist</h3>
            <p className="text-gray-600 text-sm mt-2">
              A 12-point checklist to get your profile verified and ranking.
            </p>
          </article>

          <article className="border rounded-2xl p-6 bg-gray-50">
            <span className="text-primary text-sm font-semibold">Case Study</span>
            <h3 className="font-semibold mt-2">How A Kolkata Workshop Tripled Orders</h3>
            <p className="text-gray-600 text-sm mt-2">
              Dakshin Apparel Works used DaKapda to discover suppliers and reduce lead times by 18%.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
