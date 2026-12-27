import { Link, NavLink } from "react-router";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header__inner container">
        <Link className="header__logo" to="/">
          <span className="header__logo-mark">▶</span>
          CinemaClub
        </Link>
        <nav className="header__nav">
          <NavLink className="header__link" to="/">
            סרטים
          </NavLink>
          <NavLink className="header__link" to="/actors">
            שחקנים
          </NavLink>
          <NavLink className="header__link" to="/genres">
            ז'אנרים
          </NavLink>
          <NavLink className="header__link" to="/my-list">
            הרשימה שלי
          </NavLink>
          <NavLink className="header__link" to="/about">
            אודות
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;