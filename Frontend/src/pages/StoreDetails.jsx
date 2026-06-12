import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import API from "../api/axios";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const StoreDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [store, setStore] = useState(null);
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStore = async () => {
      try {
        const { data: vendorData } = await API.get(`/vendors/${id}`);
        const { data: medicineData } = await API.get(`/medicines/store/${id}`);
        setStore(vendorData);
        setMedicines(medicineData);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchStore();
  }, [id]);

  if (loading) return (
    <div className="flex items-center justify-center h-[60vh]">
      <p className="text-slate-500 text-base">Loading store... </p>
    </div>
  );

  if (!store) return (
    <div className="text-center p-16">
      <p className="text-rose-600 text-base">Store not found </p>
    </div>
  );

  const hasLocation = store.lat !== 0 && store.lng !== 0;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 p-8">
      <div className="max-w-[800px] mx-auto">

        <button
          onClick={() => navigate(-1)}
          className="text-sm text-slate-500 mb-6 flex items-center gap-2 hover:underline"
        >
          ← Back
        </button>

        
        <div className="bg-white rounded-2xl border border-gray-200 p-7 mb-5">
          <div className="flex justify-between items-start flex-wrap gap-3">
            <div className="flex items-center gap-4">
          
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">{store.storeName}</h2>
                <p className="text-sm text-slate-400 mt-1">Owner: {store.name}</p>
              </div>
            </div>

          </div>

          <div className="border-t border-gray-100 mt-5 pt-5 flex gap-8 flex-wrap">
            <div>
              <p className="text-xs text-slate-400 mb-1">ADDRESS</p>
              <p className="text-sm text-slate-700 font-medium"> {store.address}, {store.city}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-1">PHONE</p>
              <p className="text-sm text-slate-700 font-medium"> {store.phone}</p>
            </div>
          </div>
        </div>

        {/* Map */}
        {hasLocation ? (
          <div className="rounded-2xl overflow-hidden border border-gray-200 mb-5">
            <MapContainer center={[store.lat, store.lng]} zoom={15} style={{ height: "320px", width: "100%" }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={[store.lat, store.lng]}>
                <Popup>{store.storeName}</Popup>
              </Marker>
            </MapContainer>
          </div>
        ) : (
          <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 text-yellow-800 text-sm mb-5">
             This store hasn't added their location coordinates yet.
          </div>
        )}

        
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-lg font-extrabold text-slate-900 mb-4">
            Available Medicines ({medicines.length})
          </h3>

          {medicines.length === 0 ? (
            <p className="text-slate-400 text-center py-6">No medicines listed yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {medicines.map((med) => (
                <div
                  key={med._id}
                  className="bg-slate-50 border border-gray-100 rounded-lg p-3 flex justify-between items-center"
                >
                  <div>
                    <p className="font-semibold text-slate-900 capitalize text-sm">{med.name}</p>
                    <p className="text-xs text-slate-400 mt-1 capitalize">{med.category}</p>
                  </div>

                  <div className="text-right">
                    <p className="font-extrabold text-blue-600 text-base">₹{med.price}</p>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full mt-2 inline-block border ${
                        med.inStock
                          ? "bg-green-50 text-green-600 border-green-100"
                          : "bg-rose-50 text-rose-600 border-rose-100"
                      }`}
                    >
                      {med.inStock ? "In Stock" : "Out of Stock"}
                    </span>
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

export default StoreDetail;