
import "@fontsource/montserrat";
import "@fontsource/montserrat/700.css";


export default function Navbar() {
  return (
    <header className="flex items-center justify-between px-20 py-4 shadow-sm bg-white font-montserrat font-bold">
      {/* Logo */}
      <div className="flex items-center">
        <img
          src="/images/js_logo.jpeg"
          alt="Logo"
          className="h-12 w-auto object-contain"
        />
      </div>

      {/* Nav Links */}
      <nav className="hidden md:flex space-x-10 text-gray-800">
        <a href="/" className="hover:text-black transition-colors">Home</a>
        <a href="/service" className="hover:text-black transition-colors">Service</a>
        <a href="/agents" className="hover:text-black transition-colors">Agents</a>
        <a href="/contact" className="hover:text-black transition-colors">Contact</a>
      </nav>
    </header>
  );
}
