import React, { useContext, useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { DBContext } from '../context/DataBaseContext';
import { CartContext } from '../context/CartContext';
import ProductContainer from './ProductContainer';

function ProductDetails() {
  const DB = useContext(DBContext);
  const CartCon = useContext(CartContext);

  const { products, fetchProductsSameCategory } = DB;
  const { addToCart } = CartCon;

  const [currentItem, setCurrentItem] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);
  const [faqOpen, setFaqOpen] = useState(false);
  const [alsoLike, setAlsoLike] = useState([]);
  const { id } = useParams();

  const navigate = useNavigate();

  useEffect(() => {
    const result = products?.find((item) => item.id === parseInt(id));
    if (result) {
      setCurrentItem(result);
      window.scrollTo(0, 0);
    }
  }, [id])

  useEffect(() => {
    setCurrentItem(products.find((item) => {
      return item.id == id;
    }));
  }, [products]);
  useEffect(() => {
    setAlsoLike(fetchProductsSameCategory(currentItem?.id));
  }, [currentItem]);

  return (
    <div className='py-10 sm:px-10 px-4'>
      <div className='max-w-[1200px] mx-auto'>
        <div className="topSection flex md:flex-row flex-col gap-[50px]">
          <div className="leftSide w-[100%] md:w-[50%] flex flex-col items-center">
            <div className="pictureContainer max-w-[450px] xs:h-[575px] relative">
              <img className='object-contain xs:object-cover h-full w-full rounded-md' src={currentItem?.images[currentImage]} />
              {currentItem?.sale ? <div className='absolute bottom-0 left-0 w-[60px] bg-red-500 rounded-bl-md text-white text-center font-[500]'>SALE</div> : ""}
            </div>
            <div className="imagesPreview flex flexrow w-full justify-between gap-2 pt-4">
              {currentItem?.images?.map((element, index) => {
                return (
                  <div className='pictureContainer max-w-[120px] h-[140px] flex flex-col items-center' key={index}>
                    <img className='object-cover h-full w-full rounded-md' onClick={() => { setCurrentImage(index) }} src={element} />
                    {index === currentImage ? <div className='absolute w-[80px] h-[8px] bg-gray-600 rounded-md my-[150px]'></div> : ""}
                  </div>
                )
              })}
            </div>
          </div>
          <div className="rightSide w-[100%] md:w-[50%] flex flex-col items-left border-t-[1px] border-black">
            <div className="mainInfo md:h-[575px] h-[475px] flex flex-col justify-between py-8 max-w-[500px] md:max-w-[1200px] mx-auto md:mx-0">
              <div className="itemInfo flex flex-col gap-0">
                <h2 className='text-[28px]'>{currentItem?.title}</h2>
                {currentItem?.sale ?
                  <div className='flex flex-row gap-4'>
                    <h3 className='text-[20px] sm:text-[24px] text-pmOran'>${currentItem?.sale} USD</h3>
                    <h3 className='text-[20px] sm:text-[24px] text-pmGray line-through'>${currentItem?.price} USD</h3>
                  </div>
                  :
                  <h3 className='text-[20px] sm:text-[24px] text-[#D35400]'>${currentItem?.price} USD</h3>
                }
                <p className='text-[16px] sm:text-md max-h-[175px] overflow-auto pt-6 text-pmGray'>{currentItem?.description}</p>
              </div>
              <div>
                <div className="stock">
                  {currentItem?.amount === 0 ?
                    <div className='flex flex-row items-center gap-2 py-4'>
                      <p className='text-[24px]'>Out of stock</p>
                      <div className='bg-red-600 w-[10px] h-[10px] rounded-full'></div>
                    </div> :
                    <div className='flex flex-row items-center gap-2 py-4'>
                      <p className='text-[24px]'>In stock</p>
                      <div className='bg-[#49D95F] w-[10px] h-[10px] rounded-full'></div>
                    </div>
                  }
                </div>
                {currentItem?.amount === 0 ?
                  <button className='w-full h-[75px] bg-black rounded-md flex items-center justify-center'>
                    <h2 className='text-[white] text-[28px]'>Out of stock</h2>
                  </button> :
                  <button onClick={() => { addToCart(currentItem) }} className='w-full h-[75px] bg-black rounded-md flex items-center justify-center'>
                    <h2 className='text-[white] text-[28px]'>Add to cart</h2>
                  </button>
                }
              </div>
            </div>
            <div>
              <div className='FAQ mt-4 border-t-[1px] border-b-[1px] border-[#565656] h-[140px] flex flex-row justify-between items-center' onClick={() => setFaqOpen(!faqOpen)}>
                <p className='text-[28px]'>FAQ</p>
                <p className='text-[28px]'>{faqOpen ? "-" : "+"}</p>
              </div>
              {faqOpen ?
                <div className='w-full h-[140px] border-b-[1px] border-[#565656] flex flex-col justify-between py-8'>
                  <div>
                    <p className='text-md'>Q: How long does shipping take?</p>
                  </div>
                  <div>
                    <p className='text-md'>A: Blablablabla</p>
                  </div>
                </div> :
                ""
              }
            </div>
          </div>
        </div>
        <div className="bottomSection pt-12 flex flex-col items-center">
          <h2 className='text-[28px]'>You may also like</h2>
          <div className='flex justify-between w-full'>
            <ProductContainer displayProducts={alsoLike} limit={4} displayCart={false} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails