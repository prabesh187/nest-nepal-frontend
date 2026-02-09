export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-gray-50"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold">
          Get in touch
        </h2>

        <p className="mt-4 text-gray-600">
          Have questions? We’d love to hear from you.
        </p>

        <form className="mt-10 space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded px-4 py-3"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border rounded px-4 py-3"
          />

          <textarea
            placeholder="Your Message"
            rows="4"
            className="w-full border rounded px-4 py-3"
          ></textarea>

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
