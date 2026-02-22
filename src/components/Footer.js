export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between">
        <div>
          <h2 className="text-xl font-bold mb-2">Dwello</h2>
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Dwello. All rights reserved.
          </p>
        </div>

        <nav className="flex space-x-6 mt-4 md:mt-0">
          <a href="/" className="hover:text-gray-300">Home</a>
          <a href="/service" className="hover:text-gray-300">Service</a>
          <a href="/agents" className="hover:text-gray-300">Agents</a>
          <a href="/contact" className="hover:text-gray-300">Contact</a>
        </nav>
      </div>
    </footer>
  );
}
