
import { HiOutlineHeart } from "react-icons/hi2";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar({ setCurrent, transparent = false }) {
  const navigate = useNavigate();
  const location = useLocation();

  const wishlist = useSelector((state) => state.hotel.wishlist);

  const goHome = () => {
    if (setCurrent) setCurrent(0);
    navigate("/");
  };

  const navBg = transparent
    ? "absolute top-0 left-0 right-0 bg-transparent"
    : "sticky top-0 bg-navy";

  return (
    <nav
      className={`navbar ${navBg} z-50 h-20 flex items-center justify-between px-8 lg:px-16 text-white`}
      style={{backgroundColor:"burlywood"}}
    >
      <div className="flex items-center gap-10">

        <h2
          onClick={goHome}
          className="text-3xl font-bold cursor-pointer whitespace-nowrap"
        >
        </h2>

        <button
          onClick={goHome}
          className={`font-medium transition ${
            location.pathname === "/"
            ? "text-black"
              : "text-red-700"
          }`}
        >
          Home
        </button>

        <button
          onClick={() => navigate("/products")}
          className={`font-medium transition ${location.pathname === "/products"
            ? "text-black"
              : "text-red-700"
          }`}
        >
          Hotels
        </button>

        <button
          onClick={() => navigate("/wishlist")}
          className={`flex items-center gap-2 font-medium transition ${
            location.pathname === "/wishlist"
            ? "text-black"
              : "text-red-700"
          }`}
        >

          Wishlist ({wishlist.length})
        </button>

        <button
          onClick={() => navigate("/contact")}
          className={`font-medium transition ${
            location.pathname === "/contact"
            ? "text-black"
              : "text-red-700"
          }`}
        >
          Contact
        </button>
      </div>
    </nav>
  );
}