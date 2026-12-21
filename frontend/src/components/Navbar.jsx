import React, { useContext, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/AuthContext'
import { CartContext } from '../context/CartContext';
import { TbCategory2, TbHeart } from "react-icons/tb";
import { RiAccountCircleLine, RiShoppingCartLine, RiMenuFill } from "react-icons/ri";
import { RxCross2 } from "react-icons/rx";
import { VscChecklist } from "react-icons/vsc";
import { MdLogout, MdLogin, MdOutlineSearch } from "react-icons/md";

// Shared styles
const navItem = "flex flex-col items-center gap-1 text-sm text-gray-700 hover:text-pmOran transition-colors duration-200";
const dropdownItem = "flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-gray-700 hover:bg-gray-100 hover:text-pmOran transition-colors duration-200";
const mobileItem = "flex items-center gap-3 border-b border-gray-100 py-3 text-lg text-gray-800 hover:text-pmOran transition-colors duration-200";

function Navbar() {
  const { user, logout } = useContext(UserContext);
  const { counter } = useContext(CartContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);       // mobile menu
  const [profileOpen, setProfileOpen] = useState(false); // desktop profile dropdown
  const profileRef = useRef(null);

  // Close menus when the page changes
  useEffect(() => {
    setMenuOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  // Close the mobile menu when the window grows to desktop size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close the profile dropdown on a click outside it or on Escape
  useEffect(() => {
    if (!profileOpen) return;

    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setProfileOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [profileOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate("/categories", { state: { search }, replace: true });
    setSearch("");
    setMenuOpen(false);
  };

  const handleLogout = () => {
    setProfileOpen(false);
    setMenuOpen(false);
    logout();
  };

  const cartBadge = counter > 0 && (
    <span className='absolute -right-2 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-pmOran px-1 text-[11px] font-medium text-white'>
      {counter}
    </span>
  );

  const searchForm = (extraClasses) => (
    <form onSubmit={handleSearchSubmit} className={`relative ${extraClasses}`} role="search">
      <MdOutlineSearch size={20} className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500' />
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder='Search products...'
        aria-label='Search products'
        className='h-10 w-full rounded-full border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm outline-none transition focus:border-pmOran focus:bg-white focus:ring-2 focus:ring-pmOran/20'
      />
    </form>
  );

  return (
    <header className='sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur'>
      <nav className='relative mx-auto flex h-16 max-w-[1200px] items-center gap-6 px-4 md:h-20 md:px-10'>

        {/* Left: brand */}
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className='shrink-0 text-xl font-semibold tracking-wide text-gray-900 hover:text-pmOran transition-colors duration-200 lg:text-2xl'>
          HOME
        </Link>

        {/* Middle: search (desktop) */}
        {searchForm("hidden sm:block flex-1 max-w-md")}

        {/* Right: actions (desktop) */}
        <div className='ml-auto hidden items-center gap-8 sm:flex'>
          <Link to="/categories" className={navItem}>
            <TbCategory2 size={26} />
            <span>Categories</span>
          </Link>

          <div className='relative' ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen(!profileOpen)}
              aria-expanded={profileOpen}
              aria-haspopup="menu"
              className={`${navItem} ${profileOpen ? "text-pmOran" : ""}`}
            >
              <RiAccountCircleLine size={26} />
              <span>Profile</span>
            </button>

            {profileOpen && (
              <div role="menu" className='absolute right-0 top-full mt-3 w-52 rounded-lg border border-gray-200 bg-white p-2 shadow-lg'>
                {user && (
                  <p className='truncate border-b border-gray-100 px-3 pb-2 pt-1 text-xs text-gray-500'>
                    {user.email}
                  </p>
                )}
                <Link to="/favorites" role="menuitem" className={dropdownItem}>
                  <TbHeart size={20} />
                  <span>Favorites</span>
                </Link>
                <Link to="/orders" role="menuitem" className={dropdownItem}>
                  <VscChecklist size={20} />
                  <span>Orders</span>
                </Link>
                <div className='my-1 border-t border-gray-100' />
                {user ? (
                  <button type="button" role="menuitem" onClick={handleLogout} className={dropdownItem}>
                    <MdLogout size={20} />
                    <span>Sign out</span>
                  </button>
                ) : (
                  <Link to="/signin" role="menuitem" className={dropdownItem}>
                    <MdLogin size={20} />
                    <span>Sign in</span>
                  </Link>
                )}
              </div>
            )}
          </div>

          <Link to="/cart" className={navItem}>
            <span className='relative'>
              <RiShoppingCartLine size={26} />
              {cartBadge}
            </span>
            <span>Cart</span>
          </Link>
        </div>

        {/* Right: cart + menu button (mobile) */}
        <div className='ml-auto flex items-center gap-5 sm:hidden'>
          <Link to="/cart" aria-label="Cart" className='relative text-gray-800'>
            <RiShoppingCartLine size={26} />
            {cartBadge}
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className='text-gray-800'
          >
            {menuOpen ? <RxCross2 size={28} /> : <RiMenuFill size={28} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className='absolute left-0 top-full w-full border-b border-gray-200 bg-white px-6 pb-6 pt-4 shadow-lg sm:hidden'>
            {searchForm("mb-2 w-full")}
            <Link to="/categories" className={mobileItem}>
              <TbCategory2 size={24} />
              <span>Categories</span>
            </Link>
            <Link to="/favorites" className={mobileItem}>
              <TbHeart size={24} />
              <span>Favorites</span>
            </Link>
            <Link to="/orders" className={mobileItem}>
              <VscChecklist size={24} />
              <span>My Orders</span>
            </Link>
            <Link to="/cart" className={mobileItem}>
              <RiShoppingCartLine size={24} />
              <span>Cart{counter > 0 ? ` (${counter})` : ""}</span>
            </Link>
            {user ? (
              <button type="button" onClick={handleLogout} className={`${mobileItem} w-full border-b-0 text-left`}>
                <MdLogout size={24} />
                <span>Sign out</span>
              </button>
            ) : (
              <Link to="/signin" className={`${mobileItem} border-b-0`}>
                <MdLogin size={24} />
                <span>Sign in</span>
              </Link>
            )}
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar