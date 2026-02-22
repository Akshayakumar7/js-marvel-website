import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative flex flex-col md:flex-row items-center max-w-[1400px] mx-auto px-8 lg:px-16 py-20">
      {/* Left Content */}
      <div className="w-full md:w-[45%]">
        <h1 className="text-6xl font-montserrat font-extrabold leading-tight text-black">
          Find Your <br /> <span>Dream Home</span>
        </h1>
        <p className="mt-7 text-lg font-medium text-black leading-relaxed max-w-[480px]">
          Explore our curated selection of exquisite properties meticulously tailored
          to your unique dream home vision.
        </p>
      </div>

      {/* Right Image */}
      <div className="relative w-full md:w-[55%] mt-12 md:mt-0">
        <Image
          src="/images/dream_home.webp"
          alt="Dream Home"
          width={1200}
          height={900}
          className="w-full h-auto object-cover"
          priority
        />
      </div>
    </section>
  );
}
