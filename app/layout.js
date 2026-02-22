import Navbar from "@/src/components/Navbar";
import "./globals.css";
import Footer from "@/src/components/Footer";
import "@fontsource/montserrat";

export const metadata = {
  title: "Dream Home",
  description: "Find your dream home with us",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 font-sans">
        <Navbar />
        <main className="bg-white">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
