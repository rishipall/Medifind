import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const VendorDashboard = () => {
  const { vendor } = useAuth();
  const navigate = useNavigate();
  const [medicines, setMedicines] = useState([]);
  const [form, setForm] = useState({ name: "", category: "tablet", price: "", inStock: true });
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => { if (!vendor) navigate("/vendor/login"); }, [vendor]);

  const fetchMedicines = async () => {
    try {
      const { data } = await API.get(`/medicines/store/${vendor.id}`);
      setMedicines(data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { 
    if (vendor) fetchMedicines(); 
  }, [vendor]);

  const handleChange = (e) => {
    const value = e.target.name === "inStock" ? e.target.value === "true" : e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const showMessage = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/medicines/${editId}`, form);
        showMessage("Medicine updated successfully", "success");
      } else {
        await API.post("/medicines", form);
        showMessage("Medicine added successfully", "success");
      }
      setForm({ name: "", category: "tablet", price: "", inStock: true });
      setEditId(null);
      fetchMedicines();
    } catch (err) {
      showMessage(err.response?.data?.message || "Error occurred", "error");
    }
  };

  const handleEdit = (med) => {
    setForm({ name: med.name, category: med.category, price: med.price, inStock: med.inStock });
    setEditId(med._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this medicine?")) return;
    try {
      await API.delete(`/medicines/${id}`);
      showMessage("Medicine deleted", "success");
      fetchMedicines();
    } catch { showMessage("Delete failed", "error"); }
  };

  const inStock = medicines.filter((m) => m.inStock).length;
  const outOfStock = medicines.filter((m) => !m.inStock).length;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 p-8">
      <div className="max-w-[820px] mx-auto">

        
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-slate-900">
             {vendor?.storeName}
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage your medicine inventory
          </p>
        </div>

       
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          <div className="bg-blue-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-extrabold text-blue-600">{medicines.length}</p>
            <p className="text-xs text-slate-500 mt-1">Total Medicines</p>
          </div>
          <div className="bg-green-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-extrabold text-green-600">{inStock}</p>
            <p className="text-xs text-slate-500 mt-1">In Stock</p>
          </div>
          <div className="bg-rose-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-extrabold text-rose-600">{outOfStock}</p>
            <p className="text-xs text-slate-500 mt-1">Out of Stock</p>
          </div>
        </div>

        
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
          <h3 className="text-base font-extrabold text-slate-900 mb-4">
            {editId ? " Edit Medicine" : " Add New Medicine"}
          </h3>

          {message.text && (
            <div className={`rounded-md px-4 py-2 mb-4 text-sm ${
              message.type === "success"
                ? "bg-green-50 border border-green-100 text-green-700"
                : "bg-rose-50 border border-rose-100 text-rose-700"
            }`}>
              {message.type === "success" ? "✅" : "⚠️"} {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-2">Medicine Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Paracetamol"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 text-sm border-[1.5px] border-gray-200 rounded-lg bg-slate-50 text-slate-900 focus:border-blue-600 outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-2">Category</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-sm border-[1.5px] border-gray-200 rounded-lg bg-slate-50 text-slate-900 focus:border-blue-600 outline-none"
                >
                  {["tablet", "syrup", "injection", "cream", "drops", "other"].map((c) => (
                    <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-2">Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  placeholder="e.g. 50"
                  value={form.price}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 text-sm border-[1.5px] border-gray-200 rounded-lg bg-slate-50 text-slate-900 focus:border-blue-600 outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-2">Stock Status</label>
                <select
                  name="inStock"
                  value={form.inStock}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-sm border-[1.5px] border-gray-200 rounded-lg bg-slate-50 text-slate-900 focus:border-blue-600 outline-none"
                >
                  <option value="true">In Stock</option>
                  <option value="false">Out of Stock</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="bg-blue-600 text-white rounded-lg px-5 py-2 text-sm font-bold"
              >
                {editId ? "Update Medicine" : "Add Medicine"}
              </button>

              {editId && (
                <button
                  type="button"
                  onClick={() => { setEditId(null); setForm({ name: "", category: "tablet", price: "", inStock: true }); }}
                  className="bg-slate-100 text-slate-700 rounded-lg px-4 py-2 text-sm font-medium"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-base font-extrabold text-slate-900 mb-4">
            Your Medicines ({medicines.length})
          </h3>

          {medicines.length === 0 ? (
            <div className="text-center py-8">
             
              <p className="text-sm text-slate-500">No medicines added yet</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {medicines.map((med) => (
                <div
                  key={med._id}
                  className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100"
                >
                  <div className="flex items-center gap-3">
                    <div>
                      <p className="font-semibold text-slate-900 text-sm capitalize">{med.name}</p>
                      <p className="text-xs text-slate-400 mt-1 capitalize">{med.category} · ₹{med.price}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center text-xs font-semibold px-3 py-1 rounded-full border ${
                      med.inStock ? "bg-green-50 text-green-600 border-green-100" : "bg-rose-50 text-rose-600 border-rose-100"
                    }`}>
                      {med.inStock ? "In Stock" : "Out of Stock"}
                    </span>

                    <button
                      onClick={() => handleEdit(med)}
                      className="bg-amber-50 text-amber-700 border border-amber-100 rounded-md px-3 py-1 text-sm font-semibold hover:bg-amber-100"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(med._id)}
                      className="bg-rose-50 text-rose-600 border border-rose-100 rounded-md px-3 py-1 text-sm font-semibold hover:bg-rose-100"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;