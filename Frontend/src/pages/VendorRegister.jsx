import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const VendorRegister = () => {
  const [form, setForm] = useState({
    name: "", email: "", password: "", storeName: "",
    phone: "", address: "", city: "", lat: "", lng: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const { data } = await API.post("/auth/register", form);
      login(data.vendor, data.token);
      navigate("/vendor/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: "name", label: "Full Name", placeholder: "Rishi pal" },
    { name: "email", label: "Email", placeholder: "your@email.com", type: "email" },
    { name: "password", label: "Password", placeholder: "Min 6 characters", type: "password" },
    { name: "storeName", label: "Store Name", placeholder: "Your Store Name" },
    { name: "phone", label: "Phone Number", placeholder: "+91 123456789" },
    { name: "address", label: "Store Address", placeholder: "Enter Store Address" },
    { name: "city", label: "City", placeholder: "Bhadohi" },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 flex items-center justify-center p-6 overflow-hidden">
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-10 w-full max-w-md shadow-[0_4px_24px_rgba(0,0,0,0.06)] overflow-auto max-h-[calc(100vh-96px)] box-border">
        <div className="text-center mb-8">
          <h2 className="text-xl font-extrabold text-slate-900">Register Your Store</h2>
          <p className="text-sm text-slate-400 mt-1">List your medicines and reach more customers</p>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-100 rounded-md px-4 py-3 text-rose-600 text-sm mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {fields.map((f) => (
            <div key={f.name} className="mb-3">
              <label className="text-xs font-semibold text-slate-500 block mb-2">
                {f.label}
              </label>
              <input
                type={f.type || "text"}
                name={f.name}
                placeholder={f.placeholder}
                value={form[f.name]}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 text-sm border-[1.5px] border-gray-200 rounded-lg bg-slate-50 text-slate-900 focus:border-blue-600 outline-none"
              />
            </div>
          ))}

          
          <div className="mb-3">
            <label className="text-xs font-semibold text-slate-500 block mb-2">
              Location Coordinates <span className="text-xs text-slate-400 font-normal">(optional)</span>
            </label>
            <div className="flex flex-col md:flex-row gap-3">
              <input
                type="number"
                step="any"
                name="lat"
                placeholder="Latitude"
                value={form.lat}
                onChange={handleChange}
                className="w-full md:w-1/2 px-4 py-3 text-sm border-[1.5px] border-gray-200 rounded-lg bg-slate-50 text-slate-900 focus:border-blue-600 outline-none"
              />
              <input
                type="number"
                step="any"
                name="lng"
                placeholder="Longitude"
                value={form.lng}
                onChange={handleChange}
                className="w-full md:w-1/2 px-4 py-3 text-sm border-[1.5px] border-gray-200 rounded-lg bg-slate-50 text-slate-900 focus:border-blue-600 outline-none"
              />
            </div>
            <p className="text-xs text-slate-400 mt-2">
              Get coordinates from{" "}
              <a href="https://www.latlong.net" target="_blank" rel="noreferrer" className="text-blue-600">
                latlong.net
              </a>
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white rounded-lg py-3 font-bold text-sm mt-4 hover:bg-blue-700 disabled:opacity-70 disabled:cursor-not-allowed transition"
          >
            {loading ? "Registering..." : "Register Store →"}
          </button>
        </form>

        <p className="text-center text-sm text-slate-400 mt-6">
          Already registered?{" "}
          <Link to="/vendor/login" className="text-blue-600 font-semibold no-underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default VendorRegister;