export default function SearchBar() {
  return (
    <section className="max-w-5xl mx-auto mt-10 px-6">
      <div className="flex flex-col md:flex-row items-center gap-4 bg-gray-100 p-6 rounded-lg shadow">
        <input
          type="text"
          placeholder="Location"
          className="flex-1 p-3 rounded border"
        />
        <input
          type="text"
          placeholder="Type"
          className="flex-1 p-3 rounded border"
        />
        <input
          type="text"
          placeholder="Price Range"
          className="flex-1 p-3 rounded border"
        />
        <button className="bg-black text-white px-6 py-3 rounded-lg">
          Search
        </button>
      </div>
    </section>
  );
}
