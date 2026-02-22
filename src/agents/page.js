export default function AgentsPage() {
  return (
    <section className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-4">Meet Our Agents</h1>
      <p className="text-gray-600 mb-8">
        Our experienced agents are dedicated to making your home buying journey smooth.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 border rounded-lg shadow text-center">
          <img
            src="/agent1.jpg"
            alt="Agent 1"
            className="w-32 h-32 rounded-full mx-auto mb-4"
          />
          <h2 className="text-lg font-semibold">John Doe</h2>
          <p className="text-gray-500">Senior Agent</p>
        </div>
        <div className="p-6 border rounded-lg shadow text-center">
          <img
            src="/agent2.jpg"
            alt="Agent 2"
            className="w-32 h-32 rounded-full mx-auto mb-4"
          />
          <h2 className="text-lg font-semibold">Jane Smith</h2>
          <p className="text-gray-500">Property Specialist</p>
        </div>
      </div>
    </section>
  );
}
