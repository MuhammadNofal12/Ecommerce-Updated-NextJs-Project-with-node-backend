// import "./Header.css";

// export default function Header() {
//   return (
//     <header className="main-header">
//       <div className="container-outer">
//         <div className="row">
//           <div className="header-nav col-sm-9">
//             <ul className="main-menu">
//               <li className="menu-item">
//                 <a href="#demo">Demo</a>
//               </li>

//               <li className="menu-item">
//                 <a href="#features">Features</a>
//               </li>

//               <li className="menu-item">
//                 <a
//                   href="https://landing.engotheme.com/html/ecome/documentation/index.html"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   Documentation
//                 </a>
//               </li>

//               <li className="menu-item">
//                 <a
//                   href="https://themeforest.net/user/engotheme"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   Support
//                 </a>
//               </li>
//             </ul>
//           </div>

//           <div className="col-sm-3 header-link text-right">
//             <a
//               href="https://themeforest.net/item/ecome-multipurpose-html-template-for-electronics-store/21919569?ref=engotheme"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               Purchase now

//               <img
//                 src="https://landing.engotheme.com/html/ecome/assets/images/purchase.png"
//                 alt="Purchase"
//               />
//             </a>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import "./Header.css";

export default function Header() {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`main-header ${sticky ? "sticky" : ""}`}>
      <div className="container-outer">
        <div className="row">
          <div className="header-nav col-sm-9">
            <ul className="main-menu">
              <li>
                <a href="#demo">Demo</a>
              </li>

              <li>
                <a href="#features">Features</a>
              </li>

              <li>
                <a
                  href="https://landing.engotheme.com/html/ecome/documentation/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Documentation
                </a>
              </li>

              <li>
                <a
                  href="https://themeforest.net/user/engotheme"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div className="col-sm-3 header-link text-right">
            <a
              href="https://themeforest.net/item/ecome-multipurpose-html-template-for-electronics-store/21919569?ref=engotheme"
              target="_blank"
              rel="noopener noreferrer"
            >
              Purchase Now
              {/* <img src="/images/slider/purchase.png" alt="Purchase" /> */}
              <Image
                src="/images/slider/purchase.png"
                alt="Purchase"
                width={20}
                height={20}
              />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
