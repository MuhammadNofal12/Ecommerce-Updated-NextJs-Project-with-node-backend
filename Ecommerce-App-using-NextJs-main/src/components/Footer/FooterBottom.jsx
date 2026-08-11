"use client";

import Image from "next/image";

import { paymentMethods } from "../../data/footerData";

import "./FooterBottom.css";

export default function FooterBottom() {
  return (
    <div className="f-bottom">
      <div className="container-240">
        <div className="footer-bottom-row">
          {/* Copyright */}

          <div className="f-copyright">
            <span>© 2010-2018 EngoTheme. All rights reserved.</span>
          </div>

          {/* Payment */}

          <div className="f-payment">
            {paymentMethods.map((item) => (
              <a href="#" key={item.id} aria-label={item.name}>
                <Image
                  src={item.image}
                  alt={item.name}
                  width={46}
                  height={46}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
