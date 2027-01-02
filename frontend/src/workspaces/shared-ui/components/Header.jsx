
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Header = ({
  logo = "AirVault",
  navLinks = [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/contact" },
  ],
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!localStorage.getItem("airvaultToken")
  );

  const navigate = useNavigate();
  const location = useLocation();

  // Update login status when the route changes
  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem("airvaultToken"));
  }, [location.pathname]);

  // Logout functionality
  const handleLogout = () => {
    localStorage.removeItem("airvaultToken");
    localStorage.removeItem("airvaultUser");

    setIsLoggedIn(false);
    setMenuOpen(false);

    navigate("/");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="text-2xl font-bold text-blue-700"
        >
          {logo}
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `font-medium transition ${
                  isActive
                    ? "text-blue-700"
                    : "text-gray-600 hover:text-blue-700"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          {isLoggedIn ? (
            <>
              <NavLink
                to="/dashboard"
                className="font-medium text-gray-600 hover:text-blue-700"
              >
                Dashboard
              </NavLink>

              <button
                onClick={handleLogout}
                className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="font-medium text-gray-600 hover:text-blue-700"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-gray-700 md:hidden"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-gray-200 bg-white px-6 py-4 md:hidden">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                `block py-3 font-medium ${
                  isActive
                    ? "text-blue-700"
                    : "text-gray-600 hover:text-blue-700"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          {isLoggedIn ? (
            <>
              <NavLink
                to="/dashboard"
                onClick={closeMenu}
                className="block py-3 font-medium text-gray-600 hover:text-blue-700"
              >
                Dashboard
              </NavLink>

              <button
                onClick={handleLogout}
                className="mt-2 w-full rounded-lg bg-red-600 px-4 py-3 font-medium text-white hover:bg-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                onClick={closeMenu}
                className="block py-3 font-medium text-gray-600 hover:text-blue-700"
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                onClick={closeMenu}
                className="mt-2 block rounded-lg bg-blue-700 px-4 py-3 text-center font-medium text-white hover:bg-blue-800"
              >
                Register
              </NavLink>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
