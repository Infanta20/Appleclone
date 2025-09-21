import { Search, ShoppingBag } from "lucide-react";

const navLinks = [
  { type: "logo", src: "./images/appleic.png" },
  { type: "link", name: "Store" },
  { type: "link", name: "Mac" },
  { type: "link", name: "iPad" },
  { type: "link", name: "iPhone" },
  { type: "link", name: "Watch" },
  { type: "link", name: "AirPods" },
  { type: "link", name: "TV & Home" },
  { type: "link", name: "Entertainment" },
  { type: "link", name: "Accessories" },
  { type: "link", name: "Support" },
];

function Navbar() {
  return (
    <nav className="bg-[#1d1d1f] text-white p-4 sticky top-0 z-50">
      <ul className="flex space-x-6 justify-center items-center">
        {navLinks.map((link, index) => (
          <li key={index} className="flex items-center">
            {link.type === "logo" && (
              <img
                src={link.src}
                alt="Apple Logo"
                height={20}
                width={20}
                className="object-contain"
              />
            )}
            {link.type === "link" && (
              <span className="hover:text-gray-300 text-sm font-medium cursor-pointer">
                {link.name}
              </span>
            )}
          </li>
        ))}

        {/* Right side icons */}
        <li className="flex items-center gap-4 ml-6">
          <button className="hover:text-gray-400">
            <Search size={18} />
          </button>
          <button className="hover:text-gray-400">
            <ShoppingBag size={18} />
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
