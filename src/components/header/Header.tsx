import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-[#FAF6F0] text-[#5B4636] py-6 shadow-md">
      <div className="container mx-auto flex justify-between items-center px-8">
        {/* Logo */}
        <h2 className="text-3xl font-serif tracking-wide text-[#8B6B4A]">
          Café de Luxe
        </h2>

        {/* Navigation */}
        <nav className="flex gap-10 text-lg font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition-all duration-300 ${
                isActive
                  ? "text-[#8B6B4A] border-b-2 border-[#D4AF37]"
                  : "text-[#5B4636] hover:text-[#8B6B4A]"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `transition-all duration-300 ${
                isActive
                  ? "text-[#8B6B4A] border-b-2 border-[#D4AF37]"
                  : "text-[#5B4636] hover:text-[#8B6B4A]"
              }`
            }
          >
            Menu
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `transition-all duration-300 ${
                isActive
                  ? "text-[#8B6B4A] border-b-2 border-[#D4AF37]"
                  : "text-[#5B4636] hover:text-[#8B6B4A]"
              }`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `transition-all duration-300 ${
                isActive
                  ? "text-[#8B6B4A] border-b-2 border-[#D4AF37]"
                  : "text-[#5B4636] hover:text-[#8B6B4A]"
              }`
            }
          >
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
