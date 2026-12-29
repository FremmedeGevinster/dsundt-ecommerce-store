import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { IoIosArrowForward } from "react-icons/io";
import ProductContainer from './ProductContainer'
import { DBContext } from '../context/DataBaseContext';

import Hero from "../pictures/newHeroMed.jpg"
import HeroSmall from "../pictures/newHeroSma.jpg"

const CATEGORY_NAMES = [
  { name: "All Categories", value: "all", image: HeroSmall },
  { name: "Beauty", value: "beauty" },
  { name: "Fragrances", value: "fragrances" },
  { name: "Furniture", value: "furniture" },
  { name: "Groceries", value: "groceries" },
];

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

  // One tile per category, using its own picture or the first product's picture
  const categories = CATEGORY_NAMES.map((category) => {
    if (category.image) return { name: category.name, image: category.image }; // entry has its own picture

    const product = allProducts.find((p) => p?.category?.toLowerCase() === category.value);
    return product ? { name: category.name, image: product.images?.[0] } : null;
  })
    .filter(Boolean);

  return (
    <div className='px-4 sm:px-10'>
      <div className='mx-auto flex max-w-[1200px] flex-col gap-16 py-8 sm:gap-20 sm:py-10'>
        {allProducts.length === 0 ? <p className='w-full flex justify-center font-bold text-xl'>Backend is waking up, please give it a minute!</p> : ""}
        {/* Hero */}
        <section className='grid grid-cols-1 overflow-hidden rounded-2xl bg-gray-100 md:grid-cols-2'>
          <div className='flex flex-col items-start justify-center gap-6 p-8 sm:p-12 lg:p-16'>
            <span className='rounded-full bg-white px-3 py-1 text-xs font-medium uppercase tracking-wider text-pmOran shadow-sm'>
              Home & lifestyle
            </span>
            <h1 className='text-4xl font-semibold leading-tight text-gray-900 sm:text-5xl lg:text-6xl'>
              Make your home feel like you
            </h1>
            <p className='max-w-sm text-gray-600'>
              From cozy furniture to signature scents, find the pieces that fit your everyday.
            </p>
            <button type="button" className='button h-12 px-8 text-base' onClick={() => handleNavigation("All Products")}>
              Explore the shop
            </button>
          </div>
          {/* Portrait photo shown as a framed picture instead of being stretched across the whole half */}
          <div className='flex items-center justify-center px-8 pb-8 md:py-10 md:pl-0 md:pr-12 lg:pr-16'>
            <div className='relative w-full max-w-[340px] md:max-w-[380px]'>
              <div className='absolute -bottom-3 -right-3 h-full w-full rounded-2xl bg-pmOran/15'></div>
              <img
                className='relative aspect-[3/4] w-full rounded-2xl object-cover shadow-lg'
                src={Hero}
                alt="A calm, cozy living space"
              />
            </div>
          </div>
        </section>

        {/* New arrivals */}
        <section id='arrivals'>
          <SectionHeader title="New Arrivals" onViewAll={() => handleNavigation("All Products")} />
          <ProductContainer displayProducts={allProducts.slice(0, 4)} limit={4} center />
        </section>

        {/* Shop by category: flex + wrap so a leftover tile on the last row is centered */}
        {categories.length > 0 && (
          <section>
            <SectionHeader title="Shop by category" />
            <div className='flex flex-wrap justify-center gap-3 sm:gap-5'>
              {categories.map((category) => (
                <button
                  type="button"
                  key={category.name}
                  onClick={() => handleNavigation(category.name)}
                  className='group relative aspect-square w-[calc(50%_-_0.375rem)] overflow-hidden rounded-xl bg-gray-100 text-left sm:w-[calc(33.333%_-_0.834rem)] lg:w-[calc(20%_-_1rem)]'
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
          <ProductContainer displayProducts={allProducts.slice(4, 8)} limit={4} center />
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