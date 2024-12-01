import React, { useContext } from 'react'
import ProductContainer from './ProductContainer'
import { useNavigate } from 'react-router-dom'
import { IoIosArrowDown } from "react-icons/io";

import { DBContext } from '../context/DataBaseContext';

import Hero from "../pictures/HeroPicture.jpeg"



function Home() {
  const DBCon = useContext(DBContext);
  const navigate = useNavigate();
  const { products, addOrder, fetchOrders, fetchFavorites, addProductFavorite } = DBCon;

  const handleNavigation = (categoryQuery) => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth"})
    navigate("/categories", { state: { category: categoryQuery}, replace: true });
  }

  return (

    <>
      <div onClick={() => addProductFavorite(["4", "3", "44", "33", "8", "5"])}>TEST</div>
      <div className='HeroSection flex px-0 py-0 md:px-10 md:py-10 justify-center'>
        <div className="topSection flex items-center justify-center w-full max-w-[1200px] flex-col md:flex-row">
          <div className="leftSide sm:w-[35%] md:w-[50%] w-[100%] flex flex-col md:items-start items-center gap-12 md:gap-8 z-[5] absolute md:relative">
            <div className='flex flex-col items-center sm:block'>
              <h1 className='sm:text-[70px] text-[34px] font-[500] text-white md:text-black md:text-start text-center'>Autumn Collection</h1>
              <h2 className='md:text-[50px] sm:text-[34px] text-[28px] text-white md:text-black md:text-start text-center'>New Arrivals</h2>
            </div>
            <div className=''>
              <p className='sm:text-pmGray sm:text-md md:block hidden'>Check out our new Autumn collection</p>
              <p className='sm:text-pmGray sm:text-md md:block hidden'>perfect for the colder weaher</p>
            </div>
            <div>
              <button className="w-[200px] h-[45px] px-4 py-2 bg-black rounded-sm text-white border-[1px] border-white" onClick={() => {handleNavigation("All Products")}}>Shop now</button>
            </div>
            <div className='w-[50px] h-[50px] bg-[#D9D9D9] rounded-full md:hidden flex items-center justify-center mt-5' onClick={() => document.getElementById("arrivals").scrollIntoView({behavior: "smooth"})}>
              <IoIosArrowDown size={"30px"} />
            </div>
          </div>

          <div className="rightSide relative md:w-[50%] flex justify-end w-full md:mt-0 opacity-100">
            <img className='object-fit md:max-w-[380px] max-h-[750px] md:h-[575px] w-full md:rounded-md' src={Hero} alt="Hero Image" />
            <div className="absolute inset-0 bg-black opacity-30 md:hidden"></div>
          </div>
        </div>
      </div>
      <div className="NewArrivals w-[100%] py-6 px-3 sm:px-4 md:px-10 md:mx-auto flex flex-col items-center">
        <div className='flex flex-col items-center md:items-start'>
          <h2 className='text-[40px]' id='arrivals'>New Arrivals</h2>
          <div><ProductContainer displayProducts={products.slice(0, 4)} limit={4} /></div>
          <div onClick={() => handleNavigation("Electronics")} className='mt-8 px-4 py-2 bg-black rounded-md text-[26px] text-white hover:cursor-pointer min-w-[200px] max-w-[350px] text-center hover:opacity-70 active:opacity-60 select-none'>Browse New Arrivals</div>
        </div>
      </div>
      <div className='w-[100%] py-6 px-3 sm:px-4 md:px-10 md:mx-auto flex flex-col items-center'>
        <div className="BrowseAll flex flex-col items-center md:items-start">
          <h2 className='text-[40px]'>Browse all</h2>
          <ProductContainer displayProducts={products.slice(4, 8)} limit={4} />
          <div onClick={() => handleNavigation("All Products")} className='mt-8 mb-4 px-4 py-2 bg-black rounded-md text-[26px] text-white hover:cursor-pointer min-w-[250px] max-w-[350px] text-center hover:opacity-70 active:opacity-60 select-none'>Browse All</div>
        </div>
      </div>

    </>

  )
}

export default Home

