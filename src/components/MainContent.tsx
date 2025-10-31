import { useState, useEffect } from "react";
import { useFilter } from "../hooks/useFilter";
import { Tally3 } from "lucide-react";

type Product = {
  id: number;
  title: string;
  price: number;
  rating: number;
  thumbnail: string;
  category: string;
};

function MainContent() {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    keyword,
  } = useFilter();

  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [dropDownOpen, setDropDownOpen] = useState(false);
  const itemsPerPage = 12;

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products?limit=100");
        const data = await res.json();
        setProducts(data.products);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };
    fetchProducts();
  }, []);

  // Apply filters
  useEffect(() => {
    let result = [...products];

    // Search
    if (searchQuery.trim()) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Keyword
    if (keyword) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(keyword.toLowerCase())
      );
    }

    // Price
    const min = minPrice ?? 0;
    const max = maxPrice ?? Infinity;
    result = result.filter((p) => p.price >= min && p.price <= max);

    // Category
    if (selectedCategory && selectedCategory !== "") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Dropdown filters
    if (filter === "cheap") result.sort((a, b) => a.price - b.price);
    if (filter === "expensive") result.sort((a, b) => b.price - a.price);
    if (filter === "popular") result.sort((a, b) => b.rating - a.rating);

    setFilteredProducts(result);
    setCurrentPage(1);
  }, [
    products,
    searchQuery,
    keyword,
    minPrice,
    maxPrice,
    filter,
    selectedCategory,
  ]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentItems = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section className="px-6 py-4">
      {/* Filter + Search + Price Range */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
        {/* Filter Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropDownOpen(!dropDownOpen)}
            className="px-4 py-2 border rounded-full flex items-center border-gray-300 bg-white hover:bg-gray-50"
          >
            <Tally3 className="mr-2" size={18} />
            {filter === "all"
              ? "Filter"
              : filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>
          {dropDownOpen && (
            <div className="absolute bg-white w-40 mt-2 border border-gray-200 rounded-md shadow-md z-10">
              <button
                onClick={() => {
                  setFilter("cheap");
                  setDropDownOpen(false);
                }}
                className="text-left px-4 py-2 w-full hover:bg-gray-100"
              >
                Cheap
              </button>
              <button
                onClick={() => {
                  setFilter("expensive");
                  setDropDownOpen(false);
                }}
                className="text-left px-4 py-2 w-full hover:bg-gray-100"
              >
                Expensive
              </button>
              <button
                onClick={() => {
                  setFilter("popular");
                  setDropDownOpen(false);
                }}
                className="text-left px-4 py-2 w-full hover:bg-gray-100"
              >
                Popular
              </button>
              <button
                onClick={() => {
                  setFilter("all");
                  setDropDownOpen(false);
                }}
                className="text-left px-4 py-2 w-full hover:bg-gray-100"
              >
                All
              </button>
            </div>
          )}
        </div>

        {/* Search */}
        {/* <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border px-4 py-2 rounded-full w-64 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        /> */}

        {/* Min/Max Price Inputs */}
        {/* <div className="flex gap-2 items-center">
          <input
            type="number"
            placeholder="Min Price"
            value={minPrice}
            onChange={(e) => setMinPrice(Number(e.target.value))}
            className="border px-3 py-1 rounded-md w-24"
          />
          <span>-</span>
          <input
            type="number"
            placeholder="Max Price"
            value={maxPrice === Infinity ? "" : maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="border px-3 py-1 rounded-md w-24"
          />
        </div> */}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {currentItems.length > 0 ? (
          currentItems.map((product) => (
            <div
              key={product.id}
              className="border rounded-lg p-4 shadow-sm hover:shadow-md transition bg-white"
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-40 object-cover rounded-md mb-3"
              />
              <h3 className="font-semibold text-sm line-clamp-1">
                {product.title}
              </h3>
              <p className="text-gray-500 text-sm">${product.price}</p>
              <p className="text-xs text-yellow-500 mt-1">
                ⭐ {product.rating}
              </p>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No products found.
          </p>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6 space-x-2">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 border rounded-md ${
                currentPage === i + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default MainContent;
