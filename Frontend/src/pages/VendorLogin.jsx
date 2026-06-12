import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const VendorLogin = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
   setError("");
    try {
      const { data } = await API.post("/auth/login", form);
      login(data.vendor, data.token);
      navigate("/vendor/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 flex items-center justify-center p-8">
      <div className="bg-white rounded-2xl border border-gray-200 p-8 w-full max-w-md shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
        <div className="text-center mb-6">
          <h2 className="text-xl font-extrabold text-slate-900">Vendor Login</h2>
          <p className="text-sm text-slate-400 mt-1">Welcome back! Sign in to your store</p>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-100 rounded-md p-3 text-rose-600 text-sm mb-4">
             {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label className="text-xs font-semibold text-slate-500 block mb-2">Email</label>
          <input
            type="email"
            name="email"
            placeholder="your@email.com"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 text-sm border-[1.5px] border-gray-200 rounded-lg bg-slate-50 text-slate-900 focus:border-blue-600 outline-none mb-3"
          />

          <label className="text-xs font-semibold text-slate-500 block mb-2">Password</label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 text-sm border-[1.5px] border-gray-200 rounded-lg bg-slate-50 text-slate-900 focus:border-blue-600 outline-none mb-3"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white rounded-lg py-3 font-bold text-sm mt-2 hover:bg-blue-700 disabled:opacity-70 disabled:cursor-not-allowed transition"
          >
            {loading ? "Signing in..." : "Sign In →"}
          </button>
        </form>

        <p className="text-center text-sm text-slate-400 mt-4">
          No account?{" "}
          <Link to="/vendor/register" className="text-blue-600 font-semibold no-underline">
            Register your store
          </Link>
        </p>
      </div>
    </div>
  );
};

export default VendorLogin;