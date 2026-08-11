"use client";

import Link from "next/link";
import { FaAngleRight } from "react-icons/fa";
import { verticalMenu } from "@/data/menuData";

export default function VerticalMenu() {
  return (
    <div className="widget-verticalmenu">
      {/* Button */}
      <div className="navbar-vertical">
        <button className="navbar-toggles">
          <span>All Departments</span>
        </button>
      </div>

      {/* Categories */}
      <div className="vertical-wrapper">
        <ul className="vertical-group">
          {verticalMenu.map((item) => (
            <li
              key={item.id}
              className={`vertical-item
                ${item.mega ? "mega-parent" : ""}
                ${item.links || item.columns ? "vertical-drop" : ""}
              `}
            >
              {/* Menu Title */}
              <Link href={item.href}>
                {item.title}

                {item.badge && (
                  <span className={`h-ribbon mg-l10 ${item.badge.className}`}>
                    {item.badge.text}
                  </span>
                )}

                {(item.links || item.columns) && (
                  <FaAngleRight className="menu-arrow" />
                )}
              </Link>

              {/* ---------- Simple Dropdown ---------- */}

              {item.links && (
                <div className="menu-level-1 dropdown-menu vertical-menu">
                  <ul className="vertical-menu1">
                    {item.links.map((link, index) => (
                      <li key={index}>
                        <Link href="#">{link}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* ---------- Mega Menu ---------- */}

              {item.columns && (
                <div className="menu-level-1 dropdown-menu vertical-menu v2 pd2 style1">
                  <ul className="level1 row">
                    {item.columns.map((column, index) => (
                      <li key={index} className="level2 col-md-4">
                        <Link href="#">{column.heading}</Link>

                        <ul className="menu-level-2">
                          {column.links.map((link, i) => (
                            <li key={i} className="level3">
                              <Link href="#">{link}</Link>
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
