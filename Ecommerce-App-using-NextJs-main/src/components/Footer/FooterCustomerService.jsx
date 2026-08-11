"use client";

import { customerService } from "../../data/footerData";

export default function FooterCustomerService() {
  return (
    <div className="footer-block">
      <h3 className="footer-block-title">Customer Service</h3>

      <ul className="footer-block-content">
        {customerService.map((item) => (
          <li key={item.id}>
            <a href={item.url}>{item.title}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
