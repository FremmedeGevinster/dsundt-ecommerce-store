import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { IoIosArrowForward } from "react-icons/io";
import ProductContainer from './ProductContainer'
import { DBContext } from '../context/DataBaseContext';

import Hero from "../pictures/HeroPicture.jpeg"

// Category ids in the product data and the names the Categories page uses
const CATEGORY_NAMES = {
  1: "Clothes",
  2: "Electronics",
  3: "Furniture",
  4: "Tech",
  5: "Miscellaneous",
};

// Heading with a "View all" link on the right
function SectionHeader({ title, onViewAll }) {
  return (
    <div className='mb-6 flex items-end justify-between gap-4'>
      <h2 className='text-2xl font-semibold text-gray-900 sm:text-3xl'>{title}</h2>
      {onViewAll && (
        <button
          type="button"
          onClick={onViewAll}
          className='flex shrink-0 items-center gap-1 text-sm font-medium text-gray-600 transition-colors duration-200 hover:text-pmOran'
        >
          View all <IoIosArrowForward size={14} />
        </button>
      )}
    </div>
  );
}

function Home() {
  const { products } = useContext(DBContext);
  const navigate = useNavigate();

  const allProducts = products || [];

  // Go to the Categories page with a category selected
  const handleNavigation = (categoryQuery) => {
    navigate("/categories", { state: { category: categoryQuery } });
  }

  // One tile per category, using the category picture from the product data
  const categories = Object.entries(CATEGORY_NAMES)
    .map(([id, name]) => {
      const product = allProducts.find((p) => String(p?.category?.id) === id);
      return product ? { name, image: product.category?.image || product.images?.[0] } : null;
    })
    .filter(Boolean);

  return (
    <div className='px-4 sm:px-10'>
      <div className='mx-auto flex max-w-[1200px] flex-col gap-16 py-8 sm:gap-20 sm:py-10'>

        {/* Hero */}
        <section className='grid grid-cols-1 overflow-hidden rounded-2xl bg-gray-100 md:grid-cols-2'>
          <div className='flex flex-col items-start justify-center gap-6 p-8 sm:p-12 lg:p-16'>
            <span className='rounded-full bg-white px-3 py-1 text-xs font-medium uppercase tracking-wider text-pmOran shadow-sm'>
              New Arrivals
            </span>
            <h1 className='text-4xl font-semibold leading-tight text-gray-900 sm:text-5xl lg:text-6xl'>
              Autumn Collection
            </h1>
            <p className='max-w-sm text-gray-600'>
              Check out our new Autumn collection, perfect for the colder weather.
            </p>
            <button type="button" className='button h-12 px-8 text-base' onClick={() => handleNavigation("All Products")}>
              Shop now
            </button>
          </div>
          {/* Portrait photo shown as a framed picture instead of being stretched across the whole half */}
          <div className='flex items-center justify-center px-8 pb-8 md:py-10 md:pl-0 md:pr-12 lg:pr-16'>
            <div className='relative w-full max-w-[340px] md:max-w-[380px]'>
              <div className='absolute -bottom-3 -right-3 h-full w-full rounded-2xl bg-pmOran/15'></div>
              <img
                className='relative aspect-[3/4] w-full rounded-2xl object-cover shadow-lg'
                src={Hero}
                alt="Model wearing the autumn collection"
              />
            </div>
          </div>
        </section>

        {/* New arrivals */}
        <section id='arrivals'>
          <SectionHeader title="New Arrivals" onViewAll={() => handleNavigation("All Products")} />
          <ProductContainer displayProducts={allProducts.slice(0, 4)} limit={4} />
        </section>

        {/* Shop by category */}
        {categories.length > 0 && (
          <section>
            <SectionHeader title="Shop by category" />
            <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5'>
              {categories.map((category) => (
                <button
                  type="button"
                  key={category.name}
                  onClick={() => handleNavigation(category.name)}
                  className='group relative aspect-square overflow-hidden rounded-xl bg-gray-100 text-left'
                >
                  <img
                    src={category.image}
                    alt=""
                    className='h-full w-full object-cover transition-transform duration-300 group-hover:scale-105'
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent'></div>
                  <span className='absolute bottom-3 left-3 flex items-center gap-1 font-medium text-white sm:bottom-4 sm:left-4'>
                    {category.name}
                    <IoIosArrowForward size={14} className='transition-transform duration-200 group-hover:translate-x-0.5' />
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Browse all */}
        <section>
          <SectionHeader title="Browse all" onViewAll={() => handleNavigation("All Products")} />
          <ProductContainer displayProducts={allProducts.slice(4, 8)} limit={4} />
          <div className='mt-10 flex justify-center'>
            <button type="button" onClick={() => handleNavigation("All Products")} className='button-outline h-12 px-8 text-base'>
              Browse all products
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Home