export default function ContactPage() {
  return (
    <section className="max-w-4xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
      <p className="text-gray-600 mb-8">
        Have questions? Reach out to us and our team will get back to you quickly.
      </p>

      <form className="grid gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="border p-3 rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border p-3 rounded"
        />
        <textarea
          placeholder="Your Message"
          rows="5"
          className="border p-3 rounded"
        />
        <button
          type="submit"
          className="bg-black text-white py-3 rounded hover:bg-gray-800"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
