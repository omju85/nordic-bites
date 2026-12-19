import { NavLink, Link } from "react-router";

export function Header() {
  return (
    <header>
      <Link to="/" className="logo">
        Nordic Bites
      </Link>
      <nav>
        <ul>
          <li>
            <NavLink to="/" end>
              Forsíða
            </NavLink>
          </li>
          <li>
            <NavLink to="/matsedill">Matseðill</NavLink>
          </li>
          <li>
            <NavLink to="/um-okkur">Um okkur</NavLink>
          </li>
          <li>
            <NavLink to="/hafa-samband">Hafa samband</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
