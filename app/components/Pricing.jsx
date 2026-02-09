export default function Pricing() {
  return (
    <section
      id="pricing"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold">
          Simple pricing for every team
        </h2>

        <p className="mt-4 text-gray-600">
          Choose a plan that fits your needs.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Free */}
          <div className="border rounded-lg p-6">
            <h3 className="text-xl font-semibold">Free</h3>
            <p className="mt-2 text-3xl font-bold">Rs.0</p>
            <p className="mt-4 text-gray-600">Basic features for small teams</p>
            <button className="mt-6 w-full border px-4 py-2 rounded">
              Get Started
            </button>
          </div>

          {/* Pro */}
          <div className="border rounded-lg p-6 bg-blue-50">
            <h3 className="text-xl font-semibold">Pro</h3>
            <p className="mt-2 text-3xl font-bold">Rs.19</p>
            <p className="mt-4 text-gray-600">For growing teams</p>
            <button className="mt-6 w-full bg-blue-600 text-white px-4 py-2 rounded">
              Choose Plan
            </button>
          </div>

          {/* Enterprise */}
          <div className="border rounded-lg p-6">
            <h3 className="text-xl font-semibold">Enterprise</h3>
            <p className="mt-2 text-3xl font-bold">Custom</p>
            <p className="mt-4 text-gray-600">Advanced security & support</p>
            <button className="mt-6 w-full border px-4 py-2 rounded">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
