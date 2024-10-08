import React, { useState, useContext, useEffect } from 'react'
import { DBContext } from '../context/DataBaseContext';
import ProductContainer from './ProductContainer';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useLocation } from 'react-router-dom';


function Categories({ category, search = "" }) {

  const DBCon = useContext(DBContext);
  const { products } = DBCon;

  // All Products, Clothes, Electronics, Furniture, Tech, Miscellaneous, Sale, Search
  const [currentCategory, setCurrentCategory] = useState("All Products");
  const [currentProducts, setCurrentProducts] = useState(products);
  const [categoryOpen, setCategoryOpen] = useState(false);

  const [productsPerPage, setProductsPerPage] = useState(8)
  const [numberOfPages, setNumberOfPages] = useState(0)
  const [displayProducts, setDisplayProducts] = useState([])
  const [currentPage, setCurrentPage] = useState(0);

  const location = useLocation();

  // ? Functions

  const getCategory = (categoryId) => {
    if (categoryId === 0) {
      return products;
    }
    const result = products.filter(item => {
      if (item.category.id === categoryId) {
        return item;
      }
    });
    return result;
  }

  const convertCategoryToID = (cat) => {
    const category = cat?.toLowerCase();
    switch (category) {
      case "all products":
        return 0;
      case "clothes":
        return 1
      case "electronics":
        return 2
      case "furniture":
        return 3
      case "tech":
        return 4
      case "miscellaneous":
        return 5
    }

  }

  const fetchSearchQueryProducts = (search) => {
    const result = products.filter(item => {
      if (item?.title?.toLowerCase().includes(search?.toLowerCase())) {
        return item
      }
    });
    return result;
  }

  const handleSale = () => {
    const result = products.filter(item => {
      if (item.sale) {
        return item;
      }
    });
    setCurrentCategory("Sale");
    setCurrentProducts(result);
  }

  const updatePages = () => {
    const numberOfPages = Math.ceil(currentProducts.length / productsPerPage);
    setNumberOfPages(numberOfPages);
    const pageArray = [];
    let number = 0;
    while (number < currentProducts.length) {
      pageArray.push(currentProducts.slice(number, number + productsPerPage))
      number += productsPerPage;
    }
    setDisplayProducts(pageArray);
  }

  const incrementPage = () => {
    if (currentPage < numberOfPages - 1) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    }
  }

  const decreasePage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    }
  }

  const handleSearch = (currentSearch) => {
    setCurrentCategory("Search");
    setCurrentProducts(fetchSearchQueryProducts(currentSearch));
  }

  // ? UseEffects

  useEffect(() => {
    updatePages();
  }, [currentProducts])

  useEffect(() => {
    if (currentProducts.length < 1) {
      setCurrentProducts(products);
    }
  }, [products])

  useEffect(() => {
    setCurrentCategory("All Products");
  }, [location.state]);

  useEffect(() => {
    if (currentCategory != "Sale" && currentCategory != "Search") {
      setCurrentProducts(getCategory(convertCategoryToID(currentCategory)));
    }
    setCurrentPage(0);
  }, [currentCategory])

  useEffect(() => {
    if (location.state?.search) {
      handleSearch(location.state?.search);
    }
  }, [location.state?.search]);

  useEffect(() => {
    if (location.state?.category) {
      setCurrentCategory(location.state?.category);
    }
  }, [location.state?.category]);

  

  return (
    <>
      {currentProducts.length > 0 ?
        <div className='md:px-10 px-4 py-10 flex justify-center'>
          <div className='flex flex-col md:flex-row max-w-[1200px]'>
            <div onClick={() => setCategoryOpen(!categoryOpen)} className="categories md:w-[235px] md:mr-10 border-t-[1px] border-b-[1px] border-black py-4 md:border-0 md:py-0">
              <h2 className={`text-[24px] flex justify-between`}>
                <p className='flex justify-center'>Categories</p>
                {categoryOpen ? <p className='md:hidden h-full'>-</p> : <p className='md:hidden'>+</p>}
              </h2>
              <div className={`md:flex flex-col gap-2 ${categoryOpen ? "flex" : "hidden"}`}>
                <p onClick={() => setCurrentCategory("All Products")} className={`text-[16px md:border-none md:m-0 md:pt-4 ${categoryOpen ? "flex mt-4 pt-2 border-t-[1px]" : ""} border-black hover:cursor-pointer ${currentCategory === "All Products" ? "text-black font-[500]" : "text-pmGray"}`}>{currentCategory === "All Products" ? `All Products (${currentProducts?.length})` : "All Products"}</p>
                <p onClick={() => setCurrentCategory("Clothes")} className={`text-[16px] hover:cursor-pointer ${currentCategory === "Clothes" ? "text-black font-[500]" : "text-pmGray"}`}>{currentCategory === "Clothes" ? `Clothes (${currentProducts?.length})` : "Clothes"}</p>
                <p onClick={() => setCurrentCategory("Electronics")} className={`text-[16px] hover:cursor-pointer ${currentCategory === "Electronics" ? "text-black font-[500]" : "text-pmGray"}`}>{currentCategory === "Electronics" ? `Electronics (${currentProducts?.length})` : "Electronics"}</p>
                <p onClick={() => setCurrentCategory("Furniture")} className={`text-[16px] hover:cursor-pointer ${currentCategory === "Furniture" ? "text-black font-[500]" : "text-pmGray"}`}>{currentCategory === "Furniture" ? `Furniture (${currentProducts?.length})` : "Furniture"}</p>
                <p onClick={() => setCurrentCategory("Tech")} className={`text-[16px] hover:cursor-pointer ${currentCategory === "Tech" ? "text-black font-[500]" : "text-pmGray"}`}>{currentCategory === "Tech" ? `Tech (${currentProducts?.length})` : "Tech"}</p>
                <p onClick={() => setCurrentCategory("Miscellaneous")} className={`text-[16px] hover:cursor-pointer ${currentCategory === "Miscellaneous" ? "text-black font-[500]" : "text-pmGray"}`}>{currentCategory === "Miscellaneous" ? `Miscellaneous (${currentProducts?.length})` : "Miscellaneous"}</p>
                <p onClick={() => handleSale()} className={`text-[16px] hover:cursor-pointer ${currentCategory === "Sale" ? "text-black font-[500]" : "text-pmGray"}`}>{currentCategory === "Sale" ? `Sale(${currentProducts?.length})` : "Sale"}</p>
              </div>
            </div>
            <div className="products">
              <h2 className='text-[24px] font-[500] py-4 md:pb-4 md:pt-0 w-full'>{currentCategory} ({currentProducts?.length})</h2>
              <ProductContainer displayProducts={displayProducts[currentPage]} />
              <div className="navigation flex flex-row gap-2 items-center justify-center w-[100%] mt-4">
                <div onClick={() => decreasePage()} className='w-[30px] h-[30px] flex items-center justify-center hover:cursor-pointer rounded-md'>
                  <IoIosArrowBack size={"25px"} color='#565656' />
                </div>
                <div className="pageNumber h-[30px] w-[50px] text-[#565656] flex items-center justify-center">
                  {`${currentPage + 1}/${numberOfPages}`}
                </div>
                <div onClick={() => incrementPage()} className='w-[30px] h-[30px] flex items-center justify-center hover:cursor-pointer rounded-md'>
                  <IoIosArrowForward size={"25px"} color='#565656' />
                </div>
              </div>
            </div>
          </div>
        </div>
        :
        <div className='flex w-full items-center justify-center py-10 text-[30px] font-[500]'>No items to display</div>
      }
    </>


  )
}

export default Categories