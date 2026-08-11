import Header from "@/components/Header/Header";
import HeaderCenter from "@/components/HeaderCenter/HeaderCenter";
import HeaderBottom from "@/components/HeaderBottom/HeaderBottom";
import HomeBanner from "@/components/HomeBanner/HomeBanner";
import FlashDeals from "@/components/FlashDeals/FlashDeals";
import ProductShowcase from "@/components/ProductShowcase/ProductShowcase";

import BestSeller from "@/components/BestSeller/BestSeller";

import PromoBanner from "@/components/PromoBanner/PromoBanner";

import NewRelease from "@/components/NewRelease/NewRelease";

import ShopByBrand from "@/components/ShopByBrand/ShopByBrand";

import ProductCategories from "@/components/ProductCategories/ProductCategories";

import ShippingPromo from "@/components/ShippingPromo/ShippingPromo";

import MoreProduct from "@/components/MoreProduct/MoreProduct";

import Feature from "@/components/Feature/Feature";

import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <HeaderCenter />
      <HeaderBottom />
      <HomeBanner />
      <FlashDeals />
      <ProductShowcase />
      <BestSeller />

      <PromoBanner />

      <NewRelease />

      <ShopByBrand />

      <ProductCategories />

      <ShippingPromo />

      <MoreProduct />

      <Feature />

      <Footer />
    </>
  );
}
