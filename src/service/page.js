export default function ServicePage() {
  return (
    <section className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-4">Our Services</h1>
      <p className="text-gray-600 mb-8">
        We provide expert guidance, personalized property listings, and trusted
        agents to help you find your dream home.
      </p>

      <ul className="grid md:grid-cols-2 gap-6">
        <li className="p-6 border rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Property Search</h2>
          <p className="text-gray-600">
            Browse thousands of listings tailored to your preferences.
          </p>
        </li>
        <li className="p-6 border rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Expert Agents</h2>
          <p className="text-gray-600">
            Work with trusted agents who guide you every step of the way.
          </p>
        </li>
      </ul>
    </section>
  );
}
