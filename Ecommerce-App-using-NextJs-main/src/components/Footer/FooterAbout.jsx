"use client";

import Image from "next/image";
import Link from "next/link";

import { FaTwitter, FaDribbble, FaBehance, FaInstagram } from "react-icons/fa";

export default function FooterAbout({ companyInfo = {}, socialLinks = [] }) {
  const iconMap = {
    FaTwitter,
    FaDribbble,
    FaBehance,
    FaInstagram,
  };

  return (
    <div className="footer-block footer-about">
      {/* Logo */}
      <div className="f-logo">
        <Link href="/">
          <Image
            src={companyInfo.logo || "/images/footer/logo.png"}
            alt="Ecome Logo"
            width={170}
            height={45}
            priority
          />
        </Link>
      </div>

      {/* Contact Information */}
      <ul className="footer-block-content">
        <li className="address">
          <span>{companyInfo.address}</span>
        </li>

        <li className="phone">
          <span>{companyInfo.phone}</span>
        </li>

        <li className="email">
          <span>{companyInfo.email}</span>
        </li>

        <li className="time">
          <span>{companyInfo.workingHours}</span>
        </li>
      </ul>

      {/* Social Links */}
      <div className="footer-social social">
        <h3 className="footer-block-title">Follow us</h3>

        <div className="social-links">
          {socialLinks.map((item) => {
            const Icon = iconMap[item.icon];

            if (!Icon) return null;

            return (
              <a
                key={item.id}
                href={item.url}
                aria-label={item.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
