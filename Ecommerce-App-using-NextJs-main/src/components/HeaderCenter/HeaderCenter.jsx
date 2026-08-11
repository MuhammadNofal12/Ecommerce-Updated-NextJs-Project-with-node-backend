// "use client";

// import "./HeaderCenter.css";
// import Link from "next/link";
// import Image from "next/image";

// import {
//   logo,
//   searchSuggestions,
//   categories,
//   popularTags,
//   miniCart,
//   contactInfo,
// } from "./headerData";

// import {
//   FaSearch,
//   FaCaretDown,
//   FaUser,
//   FaHeart,
//   FaShoppingCart,
//   FaPhoneAlt,
//   FaBars,
//   FaTimes,
// } from "react-icons/fa";

// export default function HeaderCenter() {
//   return (
//     <section className="header-center">
//       <div className="container-outer">
//         <div className="header-row">
//           {/* ================= LOGO ================= */}

//           <div className="header-logo">
//             {/* <a href="/">
//               <img src={logo} alt="Logo" />
//             </a> */}
//             <Link href="/">
//               <Image src={logo} alt="Logo" width={180} height={50} priority />
//             </Link>
//           </div>

//           {/* ================= SEARCH ================= */}

//           <div className="header-search">
//             <form className="search-form">
//               <input type="text" placeholder="I'm shopping for..." />

//               {/* Suggestions */}

//               <ul className="search-suggestions">
//                 {searchSuggestions.map((item) => (
//                   <li key={item.id}>
//                     {/* <a href="#">
//                       <div className="suggestion-image">
//                         <img src={item.image} alt={item.title} />
//                       </div>

//                       <h3>{item.title}</h3>
//                     </a> */}
//                     <Link href="#">
//                       <div className="suggestion-image">
//                         <Image
//                           src={item.image}
//                           alt={item.title}
//                           width={80}
//                           height={80}
//                         />
//                       </div>

//                       <h3>{item.title}</h3>
//                     </Link>
//                   </li>
//                 ))}
//               </ul>

//               {/* Category */}

//               <div className="search-category">
//                 <button type="button">
//                   All Categories
//                   <FaCaretDown />
//                 </button>

//                 <ul>
//                   {categories.map((category, index) => (
//                     <li key={index}>
//                       <a href="#">{category}</a>
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               <button className="search-btn" type="submit">
//                 <FaSearch />
//               </button>
//             </form>

//             {/* Tags */}

//             <div className="search-tags">
//               <span>Most searched :</span>

//               {popularTags.map((tag, index) => (
//                 <a href="#" key={index}>
//                   {tag}
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* ================= RIGHT ================= */}

//           <div className="header-right">
//             {/* Phone */}

//             <div className="call-box">
//               <div className="call-icon">
//                 <Image
//                   src="/images/slider/icon-call.png"
//                   alt="Call"
//                   width={24}
//                   height={24}
//                 />
//                 {/* <FaPhoneAlt /> */}
//               </div>

//               <div className="call-info">
//                 <span>{contactInfo.text}</span>
//                 <h5>{contactInfo.phone}</h5>
//               </div>
//             </div>

//             {/* Icons */}

//             <div className="header-icons">
//               {/* <a href="#">
//                 <FaUser />
//               </a> */}
//               <Link href="/login" className="user-icon">
//                 <FaUser />
//               </Link>

//               <a href="#">
//                 <FaHeart />
//               </a>

//               <div className="cart-box">
//                 <a href="#">
//                   <FaShoppingCart />
//                   <span className="cart-count">0</span>
//                 </a>

//                 <div className="mini-cart">
//                   {miniCart.map((item) => (
//                     <div className="cart-item" key={item.id}>
//                       <Image
//                         src={item.image}
//                         alt={item.name}
//                         width={100}
//                         height={100}
//                       />

//                       <div className="cart-info">
//                         <h4>{item.name}</h4>

//                         <p>
//                           {item.price}
//                           <span> (x{item.qty})</span>
//                         </p>
//                       </div>

//                       <button type="button">
//                         <FaTimes />
//                       </button>
//                     </div>
//                   ))}

//                   <div className="cart-footer">
//                     <div className="subtotal">
//                       <span>Subtotal</span>
//                       <strong>$120.00</strong>
//                     </div>

//                     <div className="cart-buttons">
//                       <a href="#">View Cart</a>

//                       <a href="#" className="checkout-btn">
//                         Checkout
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Mobile */}

//               <button className="mobile-menu-btn" type="button">
//                 <FaBars />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import "./HeaderCenter.css";

import Link from "next/link";
import Image from "next/image";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useSelector, useDispatch } from "react-redux";

import {
  logo,
  searchSuggestions,
  categories,
  popularTags,
  contactInfo,
} from "./headerData";

import ProfileDropdown from "./ProfileDropdown";

import { removeFromCart } from "@/redux/slices/cartSlice";

import {
  FaSearch,
  FaCaretDown,
  FaHeart,
  FaShoppingCart,
  FaBars,
  FaTimes,
} from "react-icons/fa";

export default function HeaderCenter() {
  const dispatch = useDispatch();
  const router = useRouter();

  const [keyword, setKeyword] = useState("");

  const cartItems = useSelector((state) => state.cart.cartItems);

  const handleSearch = (e) => {
    e.preventDefault();

    if (!keyword.trim()) return;

    router.push(`/search?keyword=${encodeURIComponent(keyword)}`);
  };

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const subtotal = cartItems.reduce((total, item) => {
    const price =
      typeof item.price === "string"
        ? Number(item.price.replace("$", ""))
        : item.price;

    return total + price * item.quantity;
  }, 0);

  return (
    <section className="header-center">
      <div className="container-outer">
        <div className="header-row">
          {/* ================= LOGO ================= */}

          <div className="header-logo">
            <Link href="/">
              <Image src={logo} alt="Logo" width={180} height={50} priority />
            </Link>
          </div>

          {/* ================= SEARCH ================= */}

          <div className="header-search">
            <form className="search-form" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="I'm shopping for..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />

              {/* Suggestions */}

              <ul className="search-suggestions">
                {searchSuggestions.map((item) => (
                  <li key={item.id}>
                    <Link href="#">
                      <div className="suggestion-image">
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={80}
                          height={80}
                        />
                      </div>

                      <h3>{item.title}</h3>
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Categories */}

              <div className="search-category">
                <button type="button">
                  All Categories
                  <FaCaretDown />
                </button>

                <ul>
                  {categories.map((category, index) => (
                    <li key={index}>
                      <Link href="#">{category}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <button className="search-btn" type="submit" aria-label="Search">
                <FaSearch />
              </button>
            </form>

            {/* Popular Tags */}

            <div className="search-tags">
              <span>Most searched :</span>

              {popularTags.map((tag, index) => (
                <Link href="#" key={index}>
                  {tag}
                </Link>
              ))}
            </div>
          </div>

          {/* ================= RIGHT ================= */}

          <div className="header-right">
            {/* Phone */}

            <div className="call-box">
              <div className="call-icon">
                <Image
                  src="/images/slider/icon-call.png"
                  alt="Call"
                  width={24}
                  height={24}
                />
              </div>

              <div className="call-info">
                <span>{contactInfo.text}</span>
                <h5>{contactInfo.phone}</h5>
              </div>
            </div>

            {/* Icons */}

            <div className="header-icons">
              {/* Profile */}

              <ProfileDropdown />

              {/* Wishlist */}

              <Link
                href="/wishlist"
                className="wishlist-link"
                aria-label="Wishlist"
              >
                <FaHeart />
              </Link>

              {/* Cart */}

              <div className="cart-box">
                <Link
                  href="/cart"
                  className="cart-link"
                  aria-label="Shopping Cart"
                >
                  <FaShoppingCart />

                  <span className="cart-count">{totalItems}</span>
                </Link>

                {/* Mini Cart */}

                <div className="mini-cart">
                  {cartItems.length === 0 ? (
                    <div className="empty-cart">Your cart is empty.</div>
                  ) : (
                    <>
                      {cartItems.map((item) => (
                        <div className="cart-item" key={item.id}>
                          <Image
                            src={item.image}
                            alt={item.title}
                            width={100}
                            height={100}
                          />

                          <div className="cart-info">
                            <h4>{item.title}</h4>

                            <p>
                              {item.price}
                              <span> (x{item.quantity})</span>
                            </p>
                          </div>

                          <button
                            type="button"
                            aria-label="Remove Item"
                            onClick={() => dispatch(removeFromCart(item.id))}
                          >
                            <FaTimes />
                          </button>
                        </div>
                      ))}

                      <div className="cart-footer">
                        <div className="subtotal">
                          <span>Subtotal</span>

                          <strong>${subtotal.toFixed(2)}</strong>
                        </div>

                        <div className="cart-buttons">
                          <Link href="/cart">View Cart</Link>

                          <Link href="/checkout" className="checkout-btn">
                            Checkout
                          </Link>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Mobile */}

              <button
                className="mobile-menu-btn"
                type="button"
                aria-label="Open Menu"
              >
                <FaBars />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
