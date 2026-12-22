import React, { useState, useContext, useEffect } from 'react'
import { useLocation } from 'react-router-dom';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { DBContext } from '../context/DataBaseContext';
import ProductContainer from './ProductContainer';

// Category names and the category id they have in the product data
// Category names shown on the page, and the "category" value the products use
const CATEGORIES = [
  { name: "All Products", value: "all" },
  { name: "Beauty", value: "beauty" },
  { name: "Fragrances", value: "fragrances" },
  { name: "Furniture", value: "furniture" },
  { name: "Groceries", value: "groceries" },
];

const PER_PAGE_OPTIONS = [8, 12, 16, 24];

// Turns a category name from somewhere else (e.g. a link) into one of ours, case-insensitive
const resolveCategory = (name) => {
  if (name?.toLowerCase() === "sale") return "Sale";
  const match = CATEGORIES.find((category) => category.name.toLowerCase() === name?.toLowerCase());
  return match ? match.name : "All Products";
};

// Page numbers to show, e.g. [0, 1, 2, "…", 9] (0-based)
const getPageNumbers = (current, total) => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i);

  const pages = [0, total - 1, current - 1, current, current + 1]
    .filter((page) => page >= 0 && page < total);
  const unique = [...new Set(pages)].sort((a, b) => a - b);

  const result = [];
  unique.forEach((page, i) => {
    if (i > 0 && page - unique[i - 1] > 1) result.push("…");
    result.push(page);
  });
  return result;
};

function Categories() {
  const { products } = useContext(DBContext);
  const location = useLocation();

  const [activeCategory, setActiveCategory] = useState("All Products"); // a category name, "Sale" or "Search"
  const [searchTerm, setSearchTerm] = useState("");
  const [perPage, setPerPage] = useState(8);
  const [currentPage, setCurrentPage] = useState(0); // 0-based

  // Read search / category from the link that brought us here.
  // A plain link to /categories (e.g. from the navbar) resets to All Products.
  useEffect(() => {
    const { search, category } = location.state || {};
    if (search) {
      setSearchTerm(search);
      setActiveCategory("Search");
    } else if (category) {
      setSearchTerm("");
      setActiveCategory(resolveCategory(category));
    } else {
      setSearchTerm("");
      setActiveCategory("All Products");
    }
  }, [location.key]);

  // Back to the first page whenever the list changes
  useEffect(() => {
    setCurrentPage(0);
  }, [activeCategory, searchTerm, perPage]);

  const allProducts = products || [];

  // The products that belong to a category name, "Sale" or "Search"
  const filterBy = (categoryName) => {
    if (categoryName === "Sale") return allProducts.filter((product) => product.sale);
    if (categoryName === "Search") {
      return allProducts.filter((product) =>
        product?.title?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    const category = CATEGORIES.find((c) => c.name === categoryName);
    if (!category || category.value === "all") return allProducts;
    return allProducts.filter(
      (product) => product?.category?.toLowerCase() === category.value
    );
  };

  const filteredProducts = filterBy(activeCategory);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
  const page = Math.min(currentPage, totalPages - 1);
  const start = page * perPage;
  const end = Math.min(start + perPage, filteredProducts.length);
  const pageProducts = filteredProducts.slice(start, end);

  const goToPage = (newPage) => {
    if (newPage < 0 || newPage >= totalPages || newPage === page) return;
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  const clearSearch = () => {
    setSearchTerm("");
    setActiveCategory("All Products");
  };

  // Entries in the category list (Search only while there is a search)
  const filterOptions = [
    ...(searchTerm ? ["Search"] : []),
    ...CATEGORIES.map((category) => category.name),
    "Sale",
  ];

  const title = activeCategory === "Search" ? `Results for "${searchTerm}"` : activeCategory;

  // Products not loaded yet
  if (allProducts.length === 0) {
    return (
      <div className='flex justify-center py-24'>
        <div className='h-10 w-10 animate-spin rounded-full border-[3px] border-gray-200 border-t-pmOran'></div>
      </div>
    );
  }

  const pageButton = 'flex h-9 min-w-[36px] items-center justify-center rounded-lg px-2 text-sm transition-colors duration-200';

  return (
    <div className='px-4 py-8 sm:px-10 sm:py-10'>
      <div className='mx-auto grid max-w-[1200px] grid-cols-1 gap-6 md:grid-cols-[200px_1fr] md:gap-10'>

        {/* Category list: chips you can scroll on mobile, a sidebar on desktop */}
        <aside>
          <h2 className='mb-3 hidden text-xs font-medium uppercase tracking-wider text-gray-400 md:block'>Categories</h2>
          <div className='-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:flex-col md:gap-1 md:overflow-visible md:px-0 md:pb-0'>
            {filterOptions.map((option) => {
              const isActive = activeCategory === option;
              const label = option === "Search" ? "Search results" : option;
              return (
                <button
                  type="button"
                  key={option}
                  onClick={() => setActiveCategory(option)}
                  aria-pressed={isActive}
                  className={`flex shrink-0 items-center justify-between gap-3 whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors duration-200 md:rounded-md md:border-0 md:px-3 md:text-left ${isActive
                    ? "border-gray-900 bg-gray-900 text-white md:bg-gray-100 md:font-medium md:text-gray-900"
                    : "border-gray-200 text-gray-600 hover:border-gray-400 hover:text-gray-900 md:hover:bg-gray-50"
                    } ${option === "Sale" && !isActive ? "md:text-red-600" : ""}`}
                >
                  <span>{label}</span>
                  <span className={`text-xs ${isActive ? "opacity-80" : "text-gray-400"}`}>{filterBy(option).length}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Products */}
        <section className='min-w-0'>

          {/* Toolbar */}
          <div className='mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
            <div className='min-w-0'>
              <div className='flex items-center gap-2'>
                <h1 className='truncate text-2xl font-semibold text-gray-900'>{title}</h1>
                {activeCategory === "Search" && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    aria-label="Clear search"
                    className='rounded-full p-1 text-gray-400 transition-colors duration-200 hover:bg-gray-100 hover:text-gray-900'
                  >
                    <RxCross2 size={18} />
                  </button>
                )}
              </div>
              <p className='mt-1 text-sm text-gray-500'>
                {filteredProducts.length === 0
                  ? "No products"
                  : `Showing ${start + 1}–${end} of ${filteredProducts.length} ${filteredProducts.length === 1 ? "product" : "products"}`}
              </p>
            </div>

            <label className='flex shrink-0 items-center gap-2 text-sm text-gray-500'>
              Show
              <select
                value={perPage}
                onChange={(e) => setPerPage(Number(e.target.value))}
                className='h-9 rounded-lg border border-gray-300 bg-white px-2 text-sm text-gray-900 outline-none transition focus:border-pmOran focus:ring-2 focus:ring-pmOran/20'
              >
                {PER_PAGE_OPTIONS.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              per page
            </label>
          </div>

          {filteredProducts.length === 0 ? (
            <div className='flex flex-col items-center rounded-xl bg-gray-50 px-6 py-16 text-center'>
              <p className='font-medium text-gray-900'>No items to display</p>
              <p className='mt-1 text-sm text-gray-500'>
                {activeCategory === "Search" ? "Try a different search term." : "Check back soon for new products."}
              </p>
              <button type="button" onClick={clearSearch} className='button mt-6'>Show all products</button>
            </div>
          ) : (
            <>
              <ProductContainer displayProducts={pageProducts} />

              {/* Page changer */}
              {totalPages > 1 && (
                <nav className='mt-10 flex items-center justify-center gap-1' aria-label="Pagination">
                  <button
                    type="button"
                    onClick={() => goToPage(page - 1)}
                    disabled={page === 0}
                    aria-label="Previous page"
                    className={`${pageButton} text-gray-600 hover:bg-gray-100 disabled:pointer-events-none disabled:opacity-30`}
                  >
                    <IoIosArrowBack size={18} />
                  </button>

                  {getPageNumbers(page, totalPages).map((number, i) =>
                    number === "…" ? (
                      <span key={`dots-${i}`} className='px-1 text-sm text-gray-400'>…</span>
                    ) : (
                      <button
                        type="button"
                        key={number}
                        onClick={() => goToPage(number)}
                        aria-current={number === page ? "page" : undefined}
                        className={`${pageButton} ${number === page
                          ? "bg-gray-900 font-medium text-white"
                          : "text-gray-600 hover:bg-gray-100"
                          }`}
                      >
                        {number + 1}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    onClick={() => goToPage(page + 1)}
                    disabled={page === totalPages - 1}
                    aria-label="Next page"
                    className={`${pageButton} text-gray-600 hover:bg-gray-100 disabled:pointer-events-none disabled:opacity-30`}
                  >
                    <IoIosArrowForward size={18} />
                  </button>
                </nav>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  )
}

export default Categories