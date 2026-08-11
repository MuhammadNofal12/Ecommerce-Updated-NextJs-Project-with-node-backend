import Link from "next/link";
import Image from "next/image";
import { mainMenu } from "@/data/menuData";

export default function MainMenu() {
  return (
    <nav className="main-menu">
      <ul className="main-menu-list">
        {mainMenu.map((item, index) => (
          <li key={index} className="menu-item">
            <Link href={item.href} className="menu-link">
              {item.icon && (
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={18}
                  height={18}
                />
              )}

              <span className="menu-text">{item.title}</span>

              {item.badge && (
                <span className={`menu-badge ${item.badge.className}`}>
                  {item.badge.text}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
