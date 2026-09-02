import React, { useContext, useEffect, useState } from 'react'
import { UserContext } from '../context/AuthContext'
import { StorageContext } from '../context/StorageContext';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import Logo from "../pictures/Logo.png"
import { TbCategory2, TbHeart } from "react-icons/tb";
import { RiAccountCircleLine, RiShoppingCartLine, RiMenuFill } from "react-icons/ri";
import { RxCross2 } from "react-icons/rx";
import { VscChecklist } from "react-icons/vsc";
import { MdLogout, MdLogin, MdOutlineSearch } from "react-icons/md";

function Navbar() {
  const AuthContext = useContext(UserContext);
  const Storage = useContext(StorageContext);
  const Cart = useContext(CartContext);
  const { user, updateUserInfo, logout } = AuthContext;
  const { total, counter } = Cart;

  const [currSearch, setCurrSearch] = useState("");
  const [active, setActive] = useState(false);
  const [activeProfile, setActiveProfile] = useState(false);

  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (active) {
      setActive(!active);
    }
    navigate("/categories", { state: { search: currSearch }, replace: true });
    document.getElementById("inputField").value = "";
  }

  const changeActive = () => {
    setActive(!active);
  }

  const changeActiveProfile = () => {
    setActiveProfile(!activeProfile);
  }

  useEffect(() => { // Update active component on window change to prevent issues.
    const handleChange = () => {
      setActive(false);
    }

    window.addEventListener("resize", handleChange);
    return () => {
      window.removeEventListener("resize", handleChange);
    }
  }, []);

  return (
    <div className='border-[1px] border-pmGray h-[80px] md:h-[120px] z-20 px-4 md:px-10 bg-white'>
      <div className={`z-20 w-full h-[80px] md:h-[120px] flex items-center max-w-[1200px] mx-auto`}>

        <div className='leftside flex flex-row gap-8 items-center w-[50%] max-w-[600px] mx-auto'>
          <Link to="/">
            <p className='lg:text-2xl text-xl hover:opacity-60 transition-all duration-200'>HOME</p>
          </Link>
          {/* <Link to="/" className="logoContainer h-[75px] w-[75px] md:w-[110px] md:h-[110px]">
            <img src={Logo} alt="Logo" className='object-fit h-full w-full' />
          </Link> */}
          <form className="searchBar max-w-[300px] sm:flex grow hidden" onSubmit={handleSearchSubmit}>
            <input id='inputField' className='border-[1px] px-2 border-black opacity-70 h-[40px] rounded-[4px] w-full' type="text" placeholder='Search...' onChange={(e) => setCurrSearch(e.target.value)} />
          </form>
        </div>

        <div className="rightside flex flex-row items-center gap-8 w-[50%] justify-end z-20 max-w-[600px]">
          <div className='sm:hidden'>
            {active ? <RxCross2 className='z-20' size={"30px"} onClick={() => changeActive()} /> : <RiMenuFill size={"30px"} onClick={() => changeActive()} />}
          </div>
          <Link to={{ pathname: '/categories', state: { unique: Date.now() } }} className="Categories flex-col items-center hidden sm:flex cursor-pointer hover:cursor-pointer hover:opacity-80 active:opacity-[65%]">
            <TbCategory2 size={"30px"} />
            <h2>Categories</h2>
          </Link>
          <div onClick={() => changeActiveProfile()} className="profile hidden sm:flex flex-col items-center cursor-pointer">
            <RiAccountCircleLine className='hover:cursor-pointer hover:opacity-80 active:opacity-[65%]' size={"30px"} />
            <h2 className='hover:cursor-pointer hover:opacity-80 active:opacity-[65%]'>Profile</h2>
            {activeProfile ?
              <div className='absolute w-[180px] max-h-[200px] border-[2px] border-pmGray rounded-md translate-y-[60px] z-10 bg-white flex flex-col gap-4 p-4'>
                <Link to="/favorites" className='flex flex-row gap-2 cursor-pointer hover:cursor-pointer hover:opacity-80 active:opacity-[65%]'>
                  <TbHeart size={"30px"} />
                  <p>Favorites</p>
                </Link>
                <Link to="/orders" className='flex flex-row gap-2 cursor-pointer hover:cursor-pointer hover:opacity-80 active:opacity-[65%]'>
                <VscChecklist size={"30px"}/>
                <p>Orders</p>
                </Link>
                <div>
                  {user ?
                    <div className='flex flex-row gap-2 cursor-pointer hover:cursor-pointer hover:opacity-80 active:opacity-[65%]'>
                      <MdLogout size={"30px"} />
                      <p onClick={() => { logout() }}>Sign out</p>
                    </div>
                    :
                    <Link className='flex flex-row gap-2 cursor-pointer hover:cursor-pointer hover:opacity-80 active:opacity-[65%]' to="/signin"><MdLogin size={"30px"} />
                      <p>Sign In</p>
                    </Link>
                  }
                </div>
              </div>
              : ""}
          </div>
          <Link to="/cart" className="cart hidden sm:flex flex-col items-center cursor-pointer hover:cursor-pointer hover:opacity-80 active:opacity-[65%]">
            <RiShoppingCartLine size={"30px"} />
            <h2>Cart</h2>
            {counter ? <div className='absolute bg-pmOran w-[20px] h-[20px] rounded-full flex items-center justify-center translate-x-[10px] translate-y-[-4px]'>
              <p className='text-[12px] text-white'>{counter}</p>
            </div> : ""}
          </Link>
        </div>
        {active ?
          <div className='absolute w-full top-[80px] bg-white  z-10 left-0 flex flex-col items-center py-[30px]'>
            <div className='flex flex-col gap-1'>
              <form className="searchBar max-w-[300px] relative sm:hidden grow flex border-b-[1px] border-pmGray py-[8px]" onSubmit={handleSearchSubmit}>
                <MdOutlineSearch size={"40px"} color="black" className='absolute top-[10.5px] left-[2.5px]'/>
                <input id='inputField' className='text-[18px] tracking-[1px] opacity-100 h-[40px] rounded-[6px] w-full pl-[44px] outline-none' type="text" placeholder="Search" onChange={(e) => setCurrSearch(e.target.value)} />
              </form>
              <Link to="/categories" onClick={() => changeActive()} className='Categories flex flex-row gap-2 border-b-[1px] border-pmGray py-[8px] items-center'>
                <TbCategory2 size={"35px"} />
                <h2 className='text-[18px] tracking-[1px]'>Categories</h2>
              </Link>
              <Link to="/favorites" onClick={() => changeActive()} className='Favorites flex flex-row gap-2 border-b-[1px] border-pmGray py-[8px] items-center'>
                <TbHeart size={"35px"} />
                <p className='text-[18px] tracking-[1px]'>Favorites</p>
              </Link>
              <Link to="/orders" onClick={() => changeActive()} className='Orders flex flex-row gap-2 border-b-[1px] border-pmGray py-[8px] items-center'>
                <VscChecklist size={"35px"} />
                <p className='text-[18px] tracking-[1px]'>My Orders</p>
              </Link>
              <Link to="/cart" onClick={() => changeActive()} className='Cart flex flex-row gap-2 border-b-[1px] border-pmGray py-[8px] items-center'>
                <RiShoppingCartLine size={"35px"} />
                <h2 className='text-[18px] tracking-[1px]'>Cart</h2>
                {counter ?
                  <div className='absolute bg-pmOran w-[20px] h-[20px] rounded-full flex items-center justify-center translate-x-[18px] translate-y-[-6px]'>
                    <p className='text-[12px] text-white'>{counter}</p>
                  </div> : ""}
              </Link>
              <div className='Search flex flex-row gap-2'>

              </div>
              {user ?
                <div className='flex flex-row gap-2 items-center' onClick={() => changeActive()}>
                  <MdLogout size={"35px"} />
                  <p className='text-[18px] tracking-[1px]' onClick={() => { logout() }}>Sign out</p>
                </div>
                :
                <Link className='flex flex-row gap-2 items-center' to="/signin"><MdLogin size={"35px"} onClick={() => changeActive()} />
                  <p className='text-[18px] tracking-[1px]'>Sign In</p>
                </Link>
              }
            </div>
          </div>
          : ""}
      </div>
    </div>
  )
}

export default Navbar