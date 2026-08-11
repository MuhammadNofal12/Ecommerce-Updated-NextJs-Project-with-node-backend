import VerticalMenu from "./VerticalMenu";
import MainMenu from "./MainMenu";
import ShippingBanner from "./ShippingBanner";
import Hero from "../Hero/Hero";

import "./HeaderBottom.css";

export default function HeaderBottom() {
  return (
    <section className="header-bottom">
      <div className="container container-240">
        <div className="header-bottom-wrapper">
          {/* Left Side */}
          <div className="header-bottom-left">
            <VerticalMenu />
          </div>

          {/* Right Side */}
          <div className="header-bottom-right">
            {/* Top Menu */}
            <div className="header-bottom-top">
              <MainMenu />
              <ShippingBanner />
            </div>

            {/* Hero Section */}
            <Hero />
          </div>
        </div>
      </div>
    </section>
  );
}
