import Image from "next/image";

export default function ShippingBanner() {
  return (
    <div className="shipping-banner">
      <Image
        src="/images/slider/icon-ship.png"
        alt="Shipping"
        width={28}
        height={28}
      />

      <span>Free Shipping on Orders $100</span>
    </div>
  );
}
