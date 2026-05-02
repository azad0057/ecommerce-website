"use client";
import React, { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";
import Link from "next/link";
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { counterIncrement } from "@/app/redux/slice/counterSlice";

import { fetchWishlistItems, handleClearWishlist, handleRemoveFromWishlist } from "@/app/commonFunction/wishlistCommon";
import { clearCart, fetchCartData, removeFromCart } from "@/app/redux/slice/cartSlice";
import { logOut } from "@/app/redux/slice/userSlice";
import axios from "axios";



export default function Header() {
  const [openDropdown, setOpenDropdown] = useState(null); // desktop
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu
  const [openSubmenu, setOpenSubmenu] = useState(null); // mobile nested submenu
  let [username, setUsername] = useState("");
  let counter = useSelector((mystore) => mystore.myCounter.count);
   let loginUser = useSelector((mystore) => mystore.myUser.user);
   const [showWishlist, setShowWishlist] = useState(false);
  const [showCart, setShowCart] = useState(false);
   const token = useSelector((state) => state.myUser.token);
  const wishlist = useSelector((state) => state.myWishlist.wishlist);
  const {cart} = useSelector((store) => store.myCart);
  let apiBaseurl = process.env.NEXT_PUBLIC_API_URL;
  const [companyInfo, setCompanyInfo] = useState([]);
 
  useEffect(() => {
    if (loginUser) {
      setUsername(loginUser);
    }
  }, [loginUser]);
  

  const dispatch = useDispatch();
  
    useEffect(() => {
    if (token) {
      fetchWishlistItems(dispatch, token);
       dispatch(fetchCartData());
    }
  }, [dispatch, token]);



  let companyData = ()=>{
  
  axios.get(`${apiBaseurl}/webcompany/viewwebcompany`)
  .then((response)=>{
    let finalRes = response.data;
    if(finalRes.status===1){
      setCompanyInfo(finalRes.companyData)
    }
  })
  .catch((error)=>{
    console.error("Error fetching company data:", error);
  
  
  
  
  }
  )}
  
  
  useEffect(()=>{
  companyData()
  },[])



  return (
    <header className=" bg-white">
      {/* Top bar */}
      <div className="max-w-[1320px] mx-auto py-2 flex flex-col md:flex-row md:justify-between md:items-center gap-2 md:gap-0 px-4">
      {/* Contact info */}
      {companyInfo.map((info, index) => (
        <p key={index} className="text-sm text-center md:text-left">
          Contact us 24/7 : {info.phone} / {info.email}
        </p>
      ))}

      {/* Login / Logout logic */}
      {username ? (
        <div className="text-gray-700 flex items-center justify-center md:justify-start gap-2 text-sm">
          <span>
           
            <span className="font-semibold text-[#C09578]"> {username?.name || "User"}</span>
          </span>
          <button
            onClick={() => dispatch(logOut())}
            className="ml-2 text-white bg-[#C09578] hover:bg-[#b18466] px-2 py-1 rounded-md text-xs transition"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="text-gray-700 flex justify-center md:justify-start gap-2 text-sm">
          <span>
            <Link href="/loginuser" className="hover:text-[#C09578]">
              Register
            </Link>
          </span>
          <span>/</span>
          <span>
            <Link href="/login" className="hover:text-[#C09578]">
              Login
            </Link>
          </span>
        </div>
      )}
    </div>

      <hr className="border-t-2 border-gray-300" />

      {/* Middle bar */}
    <div className="w-full lg:max-w-[1320px] mx-auto flex justify-between items-center py-3 md:py-5 px-4">
  {/* Logo */}
  <div className="flex items-center">
    <img
      src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/company-profile/logo/cccfbdab-3bec-439f-88b9-5694698cd302-1670132652.png"
      alt="Logo"
      className="h-8 md:h-10"
    />
  </div>

        {/* Search + Icons */}
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block lg:block">
            <input
              type="search"
              placeholder="Search Products..."
              className="border border-gray-300 rounded-md p-2"
            />
            <span className="absolute top-3 right-2">
              <CiSearch />
            </span>
          </div>

<div className="relative">
  {/* ❤️ Wishlist Icon */}
  <div
    className="border border-gray-300 rounded-md p-3 cursor-pointer hover:text-[#C09578] relative flex items-center justify-center"
    onClick={() => setShowWishlist(!showWishlist)}
  >
    {/* Wishlist count badge */}
    {wishlist.length > 0 && (
      <div className="absolute -top-2 -right-2  bg-[#C09578] text-white text-[10px] font-semibold rounded-full w-5 h-5 flex items-center justify-center shadow">
        {wishlist.length}
      </div>
    )}
    <FaHeart size={18} />
  </div>

  {/* 💖 Wishlist Popup */}
  {showWishlist && (
    <div
      className="
        fixed inset-0 sm:absolute sm:inset-auto sm:right-0 sm:mt-3 
        flex justify-center sm:justify-end items-start sm:items-start 
        z-50 bg-black/40 sm:bg-transparent backdrop-blur-[1px]
      "
    >
      <div
        className="
          w-[95vw] sm:w-80 bg-white border border-gray-200 rounded-lg shadow-xl 
          max-h-[85vh] overflow-y-auto animate-slideDown
          mt-4 sm:mt-0
        "
      >
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-3 border-b bg-gray-100 rounded-t-lg sticky top-0 z-10">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800">
            Your Wishlist
          </h3>
          <div className="flex items-center gap-3">
            {wishlist.length > 0 && (
              <button
                onClick={() => handleClearWishlist(dispatch, token)}
                className="text-xs sm:text-sm text-[#C09578] hover:underline"
              >
                Clear All
              </button>
            )}
            <button
              onClick={() => setShowWishlist(false)}
              className="text-gray-500 hover:text-red-500 text-lg sm:text-base"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Wishlist Items */}
        {wishlist.length === 0 ? (
          <p className="text-gray-500 text-center py-8 text-sm sm:text-base">
            No items in wishlist
          </p>
        ) : (
          <div className="divide-y">
            {wishlist.map((item) => (
              <div
                key={item.pid}
                className="flex flex-col sm:flex-row items-center sm:items-start gap-3 p-3 hover:bg-gray-50 transition relative"
              >
                {/* ❌ Remove Button */}
                <button
                  onClick={() =>
                    handleRemoveFromWishlist(item.pid, dispatch, token)
                  }
                  className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
                >
                  ✕
                </button>

                {/* Product Image */}
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-24 h-24 sm:w-20 sm:h-20 object-cover rounded-md border"
                />

                {/* Product Info */}
                <div className="flex-1 text-center sm:text-left">
                  <h4 className="text-sm font-semibold text-gray-800 truncate">
                    {item.title}
                  </h4>
                  <p className="text-[#C09578] font-medium text-sm mb-2">
                    Rs. {item.price}
                  </p>
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="text-xs sm:text-sm bg-[#C09578] hover:bg-[#b18466] text-white px-4 py-2 rounded-md transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )}
</div>


















<div className="relative">
  {/* 🛒 Cart Icon */}
  <div
    className="border border-gray-300 rounded-md p-3 cursor-pointer hover:text-[#C09578] relative flex items-center justify-center"
    onClick={() => setShowCart(!showCart)}
  >
    {/* Cart count badge */}
    {cart.length > 0 && (
      <div className="absolute -top-2 -right-2 bg-[#C09578] text-white text-[10px] font-semibold rounded-full w-5 h-5 flex items-center justify-center shadow">
        {cart.length}
      </div>
    )}
    <MdOutlineShoppingCart size={18} />
  </div>

  {/* 🧾 Cart Popup */}
  {showCart && (
    <div
      className="
        fixed inset-0 sm:absolute sm:inset-auto sm:right-0 sm:mt-3
        flex justify-center sm:justify-end items-start sm:items-start
        z-50 bg-black/40 sm:bg-transparent backdrop-blur-[1px]
      "
    >
      <div
        className="
          w-[95vw] sm:w-80 bg-white border border-gray-200 rounded-lg shadow-xl
          max-h-[85vh] overflow-y-auto animate-slideDown
          mt-4 sm:mt-0 
        "
      >
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-3 border-b bg-gray-100 rounded-t-lg sticky top-0 z-10">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800">
            Your Cart
          </h3>
          <div className="flex items-center gap-3">
            {cart.length > 0 && (
              <button
                onClick={() => dispatch(clearCart())}
                className="text-xs sm:text-sm text-[#C09578] hover:underline"
              >
                Clear All
              </button>
            )}
            <button
              onClick={() => setShowCart(false)}
              className="text-gray-500 hover:text-red-500 text-lg sm:text-base"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Cart Items */}
        {cart.length === 0 ? (
          <p className="text-gray-500 text-center py-8 text-sm sm:text-base">
            Your cart is empty
          </p>
        ) : (
          <div className="divide-y">
            {cart.map((item, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row items-center sm:items-start gap-3 p-3 hover:bg-gray-50 transition relative"
              >
                {/* ❌ Remove Button */}
                <button
                  onClick={() =>
                   dispatch(removeFromCart( { pid: item.pid }))
                  }
                  className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
                >
                  ✕
                </button>

                {/* Product Image */}
                <img
                  src={item.productImg}
                  alt={item.title}
                  className="w-24 h-24 sm:w-20 sm:h-20 object-cover rounded-md border"
                />

                {/* Product Info */}
                <div className="flex-1 text-center sm:text-left">
                  <h4 className="text-sm font-semibold text-gray-800 truncate">
                    {item.title}
                  </h4>
                  <p className="text-[#C09578] font-medium text-sm mb-2">
                    Rs. {Number(item.productPrice).toFixed(0)} × {item.productQty}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-4 py-3 border-t bg-gray-50 rounded-b-lg sticky bottom-0">
            <div className="flex justify-between items-center text-sm sm:text-base mb-3">
              <span className="font-semibold text-gray-700">Total:</span>
              <span className="text-[#C09578] font-semibold">
                Rs.{" "}
                {cart
                  .reduce(
                    (total, item) =>
                      total + Number(item.productPrice || 0) * (item.productQty || 0),
                    0
                  )
                  .toFixed(0)}
              </span>
            </div>
            
            <button
              
              className="w-full bg-[#C09578] hover:bg-[#b18466] text-white text-sm sm:text-base py-2 rounded-md font-semibold transition"
            >
              <Link href="/checkout">Proceed to Checkout</Link>
            </button>
          </div>
        )}
      </div>
    </div>
  )}
</div>













        </div>

        {/* Mobile Hamburger */}
        <div className="flex items-center lg:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg hover:bg-gray-100 focus:outline-none"
          >
            <svg
              className="w-5 h-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 17 14"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav
        className={`border-t-2 border-b-2 border-gray-300 ${
          menuOpen ? "block" : "hidden"
        } lg:block`}
      >
        <div className="max-w-[1320px] mx-auto p-4">
          <ul className="flex flex-col font-medium space-y-2 lg:space-y-0 lg:flex-row lg:justify-center lg:space-x-8">
            {/* Home */}
            <li>
              <Link
                href="/"
                className="block font-bold py-2 px-3 text-[#C09578] uppercase hover:text-[#C09578]"
              >
                Home
              </Link>
            </li>

            {/* ==================== LIVING ==================== */}
            <Dropdown
              title="Living"
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
              openSubmenu={openSubmenu}
              setOpenSubmenu={setOpenSubmenu}
              desktopContent={
                <div className="grid grid-cols-3 gap-6 text-sm">
                  <SubmenuDesktop
                    title="Tables"
                    links={[
                      { href: "/side-and-table", text: "Side & End Tables" },
                      { href: "/nest-of-table", text: "Nest Of Tables" },
                      { href: "/coffee-table-set", text: "Coffee Table Sets" },
                      { href: "/coffee-table", text: "Coffee Tables" },
                    ]}
                  />
                  <SubmenuDesktop
                    title="Living Storage"
                    links={[
                      { href: "/prayer-units", text: "Prayer Units" },
                      { href: "/display-unit", text: "Display Unit" },
                      { href: "/shoe-racks", text: "Shoe Racks" },
                      { href: "/chest-of-drawer", text: "Chest Of Drawers" },
                      { href: "/cabinet-and-siderow", text: "Cabinets & Sideboard" },
                      { href: "/bookshelves", text: "Bookshelves" },
                      { href: "/tv-unit", text: "TV Units" },
                    ]}
                  />
                  <SubmenuDesktop
                    title="Mirror"
                    links={[
                      { href: "/wooden-mirror", text: "Wooden Mirrors" },
                    ]}
                  />
                </div>
              }
              mobileSubmenus={[
                {
                  id: "tables",
                  title: "Tables",
                  links: [
                    { href: "/side-and-table", text: "Side & End Tables" },
                    { href: "/nest-of-table", text: "Nest Of Tables" },
                    { href: "/coffee-table-set", text: "Coffee Table Sets" },
                    { href: "/coffee-table", text: "Coffee Tables" },
                  ],
                },
                {
                  id: "living-storage",
                  title: "Living Storage",
                  links: [
                    { href: "/prayer-units", text: "Prayer Units" },
                    { href: "/display-unit", text: "Display Unit" },
                    { href: "/shoe-racks", text: "Shoe Racks" },
                    { href: "/chest-of-drawer", text: "Chest Of Drawers" },
                    { href: "/cabinet-and-siderow", text: "Cabinets & Sideboard" },
                    { href: "/bookshelves", text: "Bookshelves" },
                    { href: "/tv-unit", text: "TV Units" },
                  ],
                },
                {
                  id: "mirror",
                  title: "Mirror",
                  links: [
                    { href: "/wooden-mirror", text: "Wooden Mirrors" },
                  ],
                },
              ]}
            />

            {/* ==================== SOFA ==================== */}
            <Dropdown
              title="Sofa"
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
              openSubmenu={openSubmenu}
              setOpenSubmenu={setOpenSubmenu}
              desktopContent={
                <div className="grid grid-cols-3 gap-6 text-sm">
                  <SubmenuDesktop
                    title="Sofa Cum Bed"
                    links={[
                      { href: "/wooden-sofa-cum-bed", text: "Wooden Sofa Cum Bed" },
                    ]}
                  />
                  <SubmenuDesktop
                    title="Sofa Sets"
                    links={[
                      { href: "/l-shape-sofa", text: "L Shape Sofa" },
                      { href: "/one-seater-sofa", text: "1 Seater Sofa" },
                      { href: "/2-seater-sofa", text: "2 Seater Sofa" },
                      { href: "/3-seater-sofa", text: "3 Seater Sofa" },
                      { href: "/wooden-sofa-set", text: "Wooden Sofa Sets" },
                      { href: "/normal", text: "Normal" },
                    ]}
                  />
                  <SubmenuDesktop
                    title="Swing Jhula"
                    links={[
                      { href: "/wooden-jhula", text: "Wooden Jhula" },
                    ]}
                  />
                </div>
              }
              mobileSubmenus={[
                {
                  id: "sofa-cum-bed",
                  title: "Sofa Cum Bed",
                  links: [
                    { href: "/wooden-sofa-cum-bed", text: "Wooden Sofa Cum Bed" },
                  ],
                },
                {
                  id: "sofa-sets",
                  title: "Sofa Sets",
                  links: [
                    { href: "/l-shape-sofa", text: "L Shape Sofa" },
                    { href: "/one-seater-sofa", text: "1 Seater Sofa" },
                    { href: "/2-seater-sofa", text: "2 Seater Sofa" },
                    { href: "/3-seater-sofa", text: "3 Seater Sofa" },
                    { href: "/wooden-sofa-set", text: "Wooden Sofa Sets" },
                    { href: "/normal", text: "Normal" },
                  ],
                },
                {
                  id: "swing-jhula",
                  title: "Swing Jhula",
                  links: [
                    { href: "/wooden-jhula", text: "Wooden Jhula" },
                  ],
                },
              ]}
            />

            {/* ==================== PAGES ==================== */}
            <Dropdown
              title="Pages"
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
              openSubmenu={openSubmenu}
              setOpenSubmenu={setOpenSubmenu}
              desktopContent={
                <div className="grid grid-cols-1 gap-6 text-sm text-gray-500">
                  <ul className="space-y-2">
                    <li>
                      <Link href="/about-us" className="hover:text-[#C09578]">
                        About Us
                      </Link>
                    </li>
                    <li>
                      <Link href="/cart" className="hover:text-[#C09578]">
                        Cart
                      </Link>
                    </li>
                    <li>
                      <Link href="/checkout" className="hover:text-[#C09578]">
                        Checkout
                      </Link>
                    </li>
                    <li>
                      <Link href="/frequently-asked-questions" className="hover:text-[#C09578]">
                        Frequently Asked Questions
                      </Link>
                    </li>
                  </ul>
                </div>
              }
              mobileSubmenus={[
                {
                  id: "pages",
                  title: "Pages",
                  links: [
                    { href: "/about-us", text: "About Us" },
                    { href: "/cart", text: "Cart" },
                    { href: "/checkout", text: "Checkout" },
                    { href: "/frequently-asked-questions", text: "Frequently Asked Questions" },
                  ],
                },
              ]}
            />

            {/* Contact */}
            <li>
              <Link
                href="/contact-us"
                className="block py-2 px-3 font-bold text-gray-900 uppercase hover:text-[#C09578]"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

/* ==================== Helper Components ==================== */

// Desktop submenu section
function SubmenuDesktop({ title, links }) {
  return (
    <div>
      <h1 className="text-lg font-bold mb-4 text-gray-500">{title}</h1>
      <ul className="space-y-2">
        {links.map((link, i) => (
          <li key={i}>
            <Link href={link.href} className="text-gray-500 hover:text-[#C09578]">
              {link.text}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Dropdown({
  title,
  openDropdown,
  setOpenDropdown,
  desktopContent,
  mobileSubmenus,
  openSubmenu,
  setOpenSubmenu,
}) {
  const isOpen = openDropdown === title.toLowerCase();

  return (
    <li
      className="relative group"
      onMouseEnter={() =>
        window.innerWidth >= 1024 && setOpenDropdown(title.toLowerCase())
      }
      onMouseLeave={() =>
        window.innerWidth >= 1024 && setOpenDropdown(null)
      }
    >
      {/* Top-level Button */}
      <button
        onClick={() =>
          setOpenDropdown(isOpen ? null : title.toLowerCase())
        }
        className="flex items-center justify-between w-full lg:w-auto py-2 px-3 font-bold text-gray-900 uppercase hover:text-[#C09578]"
      >
        {title}
        <span className="ml-2">
          {isOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
        </span>
      </button>

      {/* Desktop Dropdown */}
      {/* Desktop Dropdown */}
<div
  className={`hidden lg:block absolute left-0 top-14 z-50 bg-white border border-gray-200 rounded-lg shadow-md p-4 transform-gpu transition-all duration-300 origin-top ${
    isOpen ? "opacity-100 visible rotate-x-0" : "opacity-0 invisible -rotate-x-90"
  }`}
  style={{
    minWidth: "600px",
  }}
>
  {desktopContent}
</div>


      {/* Mobile Accordion */}
      {isOpen && (
        <ul className="lg:hidden pl-6 space-y-2">
          {mobileSubmenus.map((submenu) => {
            const isSubmenuOpen = openSubmenu === submenu.id;
            return (
              <li key={submenu.id}>
                <button
                  onClick={() =>
                    setOpenSubmenu(isSubmenuOpen ? null : submenu.id)
                  }
                  className="flex justify-between w-full hover:text-[#C09578]"
                >
                  {submenu.title}
                  <span>
                    {isSubmenuOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
                  </span>
                </button>
   
                {isSubmenuOpen && (
                  <ul className="pl-4 space-y-2">
                    {submenu.links.map((link, i) => (
                      <li key={i}>
                        <Link
                          href={link.href}
                          className="text-gray-500 hover:text-[#C09578]"
                        >
                          {link.text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </li>
  );
}
