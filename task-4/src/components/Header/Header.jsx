import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/images/logo.svg";
import styles from "./Header.module.css";

const navItems = [
  { to: "/dashboard", label: "داشبورد" },
  { to: "/expenses", label: "لیست هزینه‌ها" },
];

function Header() {
  return (
    <header className={styles.header}>
      <Link to="/dashboard" className={styles.logo}>
        <img src={logo} alt="جیب‌تو" width="98" height="64" />
      </Link>
      <nav className={styles.nav}>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Header;
