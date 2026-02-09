export default function Features() {
  return (
    <section
      id="features"
      className="py-20 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Powerful Features
          </h2>
          <p className="mt-4 text-gray-600">
            Everything you need to manage your team efficiently
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white p-6 rounded-xl shadow
            hover:shadow-lg hover:-translate-y-1 transition duration-300">
            <h3 className="text-xl font-semibold">
              Team Management
            </h3>
            <p className="mt-2 text-gray-600">
              Organize teams, assign tasks, and track progress easily.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-xl shadow
            hover:shadow-lg hover:-translate-y-1 transition duration-300">
            <h3 className="text-xl font-semibold">
              Productivity Tracking
            </h3>
            <p className="mt-2 text-gray-600">
              Monitor productivity and performance in real time.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-xl shadow
            hover:shadow-lg hover:-translate-y-1 transition duration-300">
            <h3 className="text-xl font-semibold">
              Easy Collaboration
            </h3>
            <p className="mt-2 text-gray-600">
              Communicate and collaborate with your team effortlessly.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
