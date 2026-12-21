import React, { useContext, useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { FiChevronDown, FiChevronRight } from "react-icons/fi";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { DBContext } from '../context/DataBaseContext';
import { CartContext } from '../context/CartContext';
import { UserContext } from '../context/AuthContext';
import ProductContainer from './ProductContainer';

function ProductDetails() {
  const { products, fetchProductsSameCategory, currentFavorites, addProductFavorite } = useContext(DBContext);
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const [currentItem, setCurrentItem] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);
  const [faqOpen, setFaqOpen] = useState(false);
  const [alsoLike, setAlsoLike] = useState([]);
  const { id } = useParams();

  // Find the product from the URL id (runs again when the id changes or products load)
  useEffect(() => {
    const result = (products || []).find((item) => String(item.id) === String(id));
    setCurrentItem(result || null);
    setCurrentImage(0); // start on the first picture for every product
  }, [id, products]);

  useEffect(() => {
    setAlsoLike(fetchProductsSameCategory(currentItem?.id));
  }, [currentItem]);

  // Loading (products not loaded yet)
  if (!currentItem) {
    return (
      <div className='flex justify-center py-24'>
        <div className='h-10 w-10 animate-spin rounded-full border-[3px] border-gray-200 border-t-pmOran'></div>
      </div>
    );
  }

  const outOfStock = currentItem.amount <= 0;
  const isFav = (currentFavorites || []).map(String).includes(String(currentItem.id));

  // Add or remove this product from the user's favorites
  const toggleFavorite = () => {
    if (!user) return navigate("/signin");

    const productId = String(currentItem.id);
    const current = (currentFavorites || []).map(String);
    const updated = current.includes(productId)
      ? current.filter((favId) => favId !== productId)
      : [...current, productId];

    addProductFavorite(updated);
  };
  const images = currentItem.images || [];
  const discount = currentItem.sale
    ? Math.round((1 - currentItem.sale / currentItem.price) * 100)
    : 0;

  return (
    <div className='px-4 py-8 sm:px-10 sm:py-10'>
      <div className='mx-auto max-w-[1200px]'>

        {/* Breadcrumb */}
        <nav className='mb-6 flex items-center gap-1.5 text-sm text-gray-500'>
          <Link to="/" className='transition-colors duration-200 hover:text-pmOran'>Home</Link>
          <FiChevronRight size={14} />
          <Link to="/categories" className='transition-colors duration-200 hover:text-pmOran'>Categories</Link>
          <FiChevronRight size={14} />
          <span className='truncate text-gray-900'>{currentItem.title}</span>
        </nav>

        <div className='grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-16'>

          {/* Images */}
          <div className='flex flex-col gap-4'>
            <div className='relative aspect-square overflow-hidden rounded-xl bg-gray-100'>
              <img
                className='h-full w-full object-cover'
                src={images[currentImage]}
                alt={currentItem.title}
              />
              {currentItem.sale && (
                <span className='absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white shadow-sm'>
                  SALE
                </span>
              )}
            </div>

            {images.length > 1 && (
              <div className='grid grid-cols-4 gap-3 sm:grid-cols-5'>
                {images.map((element, index) => (
                  <button
                    type="button"
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    aria-label={`Show image ${index + 1}`}
                    className={`aspect-square overflow-hidden rounded-lg bg-gray-100 transition duration-200 ${index === currentImage
                      ? "ring-2 ring-pmOran ring-offset-2"
                      : "opacity-70 hover:opacity-100"
                      }`}
                  >
                    <img className='h-full w-full object-cover' src={element} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className='flex flex-col'>
            {currentItem.category?.name && (
              <p className='text-xs font-medium uppercase tracking-wider text-gray-400'>
                {currentItem.category.name}
              </p>
            )}
            <h1 className='mt-2 text-2xl font-semibold text-gray-900 sm:text-3xl'>{currentItem.title}</h1>

            <div className='mt-4 flex flex-wrap items-baseline gap-3'>
              {currentItem.sale ? (
                <>
                  <span className='text-2xl font-semibold text-pmOran'>${currentItem.sale} USD</span>
                  <span className='text-lg text-gray-400 line-through'>${currentItem.price} USD</span>
                  {discount > 0 && (
                    <span className='rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-600'>
                      -{discount}%
                    </span>
                  )}
                </>
              ) : (
                <span className='text-2xl font-semibold text-gray-900'>${currentItem.price} USD</span>
              )}
            </div>

            <p className='mt-6 leading-relaxed text-gray-600'>{currentItem.description}</p>

            {/* Stock + add to cart */}
            <div className='mt-8 flex flex-col gap-4 border-t border-gray-200 pt-6'>
              <div className='flex items-center gap-2 text-sm'>
                <span className={`h-2.5 w-2.5 rounded-full ${outOfStock ? "bg-red-500" : "bg-success_green"}`}></span>
                <span className={outOfStock ? "text-red-600" : "text-gray-700"}>
                  {outOfStock ? "Out of stock" : "In stock"}
                </span>
              </div>

              <div className='flex gap-3'>
                {outOfStock ? (
                  <button type="button" disabled className='button h-12 flex-1 text-base'>
                    Out of stock
                  </button>
                ) : (
                  <button type="button" onClick={() => addToCart(currentItem)} className='button h-12 flex-1 text-base'>
                    Add to cart
                  </button>
                )}
                <button
                  type="button"
                  onClick={toggleFavorite}
                  aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
                  aria-pressed={isFav}
                  title={isFav ? "Remove from favorites" : "Add to favorites"}
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 ${isFav
                    ? "border-red-200 bg-red-50 text-red-500 hover:bg-red-100"
                    : "border-gray-300 bg-white text-gray-700 hover:border-red-300 hover:text-red-500"
                    }`}
                >
                  {isFav ? <AiFillHeart size={22} /> : <AiOutlineHeart size={22} />}
                </button>
              </div>
            </div>

            {/* FAQ */}
            <div className='mt-8 border-y border-gray-200'>
              <button
                type="button"
                onClick={() => setFaqOpen(!faqOpen)}
                aria-expanded={faqOpen}
                className='flex w-full items-center justify-between py-4 text-left'
              >
                <span className='font-medium text-gray-900'>FAQ</span>
                <FiChevronDown
                  size={18}
                  className={`text-gray-500 transition-transform duration-200 ${faqOpen ? "rotate-180" : ""}`}
                />
              </button>
              {faqOpen && (
                <div className='pb-5 text-sm'>
                  <p className='font-medium text-gray-900'>How long does shipping take?</p>
                  <p className='mt-1 text-gray-600'>Orders are usually delivered within 3–5 business days.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* You may also like */}
        {alsoLike?.length > 0 && (
          <section className='mt-16 border-t border-gray-200 pt-12'>
            <h2 className='mb-6 text-xl font-semibold text-gray-900 sm:text-2xl'>You may also like</h2>
            <ProductContainer displayProducts={alsoLike} limit={4} displayCart={false} />
          </section>
        )}
      </div>
    </div>
  )
}

export default ProductDetails