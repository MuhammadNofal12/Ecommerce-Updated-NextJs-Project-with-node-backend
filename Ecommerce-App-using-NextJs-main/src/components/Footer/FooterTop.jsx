"use client";

import FooterAbout from "./FooterAbout";
import FooterLinks from "./FooterLinks";
import FooterCustomerService from "./FooterCustomerService";
import FooterNewsletter from "./FooterNewsletter";

import { companyInfo, socialLinks } from "../../data/footerData";

import "./FooterTop.css";

export default function FooterTop() {
  return (
    <div className="f-top">
      <div className="container-240">
        <div className="footer-top-grid">
          {/* Column 1 */}
          <div className="footer-column">
            <FooterAbout companyInfo={companyInfo} socialLinks={socialLinks} />
          </div>

          {/* Column 2 */}
          <div className="footer-column">
            <FooterLinks />
          </div>

          {/* Column 3 */}
          <div className="footer-column">
            <FooterCustomerService />
          </div>

          {/* Column 4 */}
          <div className="footer-column">
            <FooterNewsletter />
          </div>
        </div>
      </div>
    </div>
  );
}
