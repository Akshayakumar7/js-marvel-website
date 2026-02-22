// src/components/Header.jsx
import Link from 'next/link';

export default function Header() {
    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">

                {/* Logo */}
                <Link href="/" className="text-3xl font-bold text-gray-900">
                    iDwello
                </Link>

                {/* Desktop Navigation Links (Hidden on Small Screens) */}
                <nav className="hidden md:flex space-x-8 items-center text-lg">
                    <Link href="/" className="text-gray-600 hover:text-gray-900">Home</Link>
                    <Link href="/service" className="text-gray-600 hover:text-gray-900">Service</Link>
                    <Link href="/agents" className="text-gray-600 hover:text-gray-900">Agents</Link>
                    <Link href="/contact" className="text-gray-600 hover:text-gray-900">Contact</Link>
                </nav>

                {/* Actions (Search, Sign Up) */}
                <div className="flex items-center space-x-4">
                    <button className="hidden md:block text-gray-600 hover:text-gray-900">
                        {/* Search Icon Placeholder */}
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    </button>
                    <button className="hidden md:block text-gray-600 hover:text-gray-900">
                        {/* User Icon Placeholder */}
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14c-4.418 0-8 2.067-8 4.602V20h16v-1.398c0-2.535-3.582-4.602-8-4.602z"></path></svg>
                    </button>
                    <button className="bg-black text-white px-5 py-2 rounded-lg font-semibold hover:bg-gray-800 transition">
                        Sign up
                    </button>
                    {/* Mobile Menu Button Placeholder (For Mobile) */}
                    <button className="md:hidden text-gray-600">...</button>
                </div>
            </div>
        </header>
    );
}