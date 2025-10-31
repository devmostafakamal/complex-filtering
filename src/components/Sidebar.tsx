import { useEffect, useState } from "react";
import { useFilter } from "../hooks/useFilter";

interface Product {
  category: string;
}

interface FetchResponse {
  products: Product[];
}

function Sidebar() {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    keyword,
    setKeyWord,
  } = useFilter();

  const [categories, setCategories] = useState<string[]>([]);
  const [keywords] = useState<string[]>([
    "Apple",
    "watch",
    "fashion",
    "trend",
    "shoes",
    "shirt",
  ]);

  // ✅ Fetch categories safely
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data: FetchResponse = await response.json();
        const uniqueCategories = Array.from(
          new Set(data.products.map((product) => product.category))
        );
        setCategories(uniqueCategories);
      } catch (error) {
        console.error("fetching product error", error);
      }
    };
    fetchCategories();
  }, []);

  // ✅ Type-safe input handlers
  const handleMinPrice = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setMinPrice(value ? parseFloat(value) : 0); // default 0 instead of undefined
  };

  const handleMaxPrice = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setMaxPrice(value ? parseFloat(value) : 0);
  };

  const handleRadioCategory = (category: string) => {
    setSelectedCategory(category);
  };

  const handleKeywordClick = (word: string) => {
    setKeyWord(word);
  };

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setMinPrice(0);
    setMaxPrice(0);
    setKeyWord("");
  };

  return (
    <div className="w-74 h-screen bg-white shadow-lg border-r border-gray-200 p-6 flex flex-col mt-4">
      {/* Store Title */}
      <h2 className="text-2xl font-bold text-gray-800 mb-10 mt-2 text-center tracking-wide">
        React Store
      </h2>

      {/* Search Section */}
      <section>
        <label className="block text-sm font-semibold text-gray-600 mb-2">
          Search Products
        </label>
        <div className="relative mb-6">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border border-gray-300 rounded-lg py-2 pl-10 pr-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
          <svg
            className="w-5 h-5 absolute left-3 top-2.5 text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Price Filter */}
        <label className="block text-sm font-semibold text-gray-600 mb-2">
          Filter by Price
        </label>
        <div className="flex flex-col space-y-3">
          <input
            type="number"
            placeholder="Min price"
            value={minPrice ?? ""}
            onChange={handleMinPrice}
            className="border border-gray-300 rounded-lg py-2 px-4 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
          <input
            type="number"
            placeholder="Max price"
            value={maxPrice ?? ""}
            onChange={handleMaxPrice}
            className="border border-gray-300 rounded-lg py-2 px-4 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>

        {/* Categories */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-2">
            Categories
          </h2>
          <div className="space-y-1">
            {categories.map((category, index) => (
              <label
                key={index}
                className="flex items-center cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition-all"
              >
                <input
                  type="radio"
                  name="category"
                  value={category}
                  checked={selectedCategory === category}
                  onChange={() => handleRadioCategory(category)}
                  className="mr-3 w-4 h-4 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700 text-sm capitalize">
                  {category}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Keyword Section */}
        <div className="mt-4 mb-5">
          <h2 className="font-semibold text-xl mb-4 border-b border-gray-200 pb-2">
            Keywords
          </h2>
          <div>
            {keywords.map((word, index) => (
              <button
                key={index}
                onClick={() => handleKeywordClick(word)}
                className={`flex gap-2 px-4 py-2 w-full text-left rounded hover:bg-gray-200 ${
                  keyword === word ? "bg-blue-100 text-blue-600" : ""
                }`}
              >
                {word}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleReset}
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-semibold mt-2 transition-all w-full"
        >
          Reset Filter
        </button>
      </section>
    </div>
  );
}

export default Sidebar;
