export default function Features() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-24 items-center">
        {/* Left Image */}
        <img
          src="/images/luxury.jpg"
          alt="Luxury Home"
          className="rounded-xl shadow-lg h-84 w-full object-cover"
        />

        {/* Right Content */}
        <div className="space-y-6 md:ml-8">
          <h2 className="text-3xl font-bold text-black">
            We Help You To Find <br /> Your Dream Home
          </h2>
          <p className="text-black font-bold">
            From cozy cottages to luxurious estates, our dedicated team guides you
            through every step of the journey, ensuring your dream home becomes a reality.
          </p>

          {/* Stats */}
           {/* Stats */}
          <div className="grid grid-cols-3 gap-6">
            <div>
              <h3 className="text-2xl font-bold text-black">8K+</h3>
              <p className="text-black font-bold text-sm">Houses Available</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-black">6K+</h3>
              <p className="text-black font-bold text-sm">Houses Sold</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-black">2K+</h3>
              <p className="text-black font-bold text-sm">Trusted Agents</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
