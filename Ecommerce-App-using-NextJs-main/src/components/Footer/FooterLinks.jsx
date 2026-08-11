"use client";

import { quickMenu } from "../../data/footerData";

export default function FooterLinks() {
  return (
    <div className="footer-block">
      <h3 className="footer-block-title">Quick menu</h3>

      <ul className="footer-block-content">
        {quickMenu.map((item) => (
          <li key={item.id}>
            <a href={item.url}>{item.title}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
