import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { vendor, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="bg-white border-b border-gray-200 px-8 h-16 flex items-center justify-between sticky top-0 z-50">
      <Link to="/" className="flex items-center gap-2.5 no-underline">
        <span className="font-bold text-2xl text-slate-800 tracking-tight">
          MediFind
        </span>
      </Link>

      <div className="flex items-center gap-3">
        {vendor ? (
          <>
            <span className="text-sm text-slate-500"> {vendor.storeName}</span>

            <Link
              to="/vendor/dashboard"
              className="bg-blue-50 text-blue-600 px-4 py-2 rounded-md text-sm font-semibold border border-blue-200 no-underline"
            >
              Dashboard
            </Link>

            <button
              onClick={() => {
                logout();
                navigate("/");
              }}
              className="bg-pink-50 text-pink-600 px-4 py-2 rounded-md text-sm font-semibold border border-pink-200 cursor-pointer"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/vendor/login"
              className="text-sm text-slate-500 no-underline font-medium"
            >
              Vendor Login
            </Link>

            <Link
              to="/vendor/register"
              className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-semibold no-underline"
            >
              Register Store
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;