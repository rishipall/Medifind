import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { getDistanceKm } from "../utils/distance";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const medicineName = searchParams.get("name");
  const userLat = parseFloat(searchParams.get("lat"));
  const userLng = parseFloat(searchParams.get("lng"));
  const hasLocation = !isNaN(userLat) && !isNaN(userLng);

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        const { data } = await API.get(`/medicines/search?name=${medicineName}`);
        if (hasLocation) {
          const withDistance = data.map((med) => {
            const { lat, lng } = med.vendorId;
            const distance = lat && lng ? getDistanceKm(userLat, userLng, lat, lng) : null;
            return { ...med, distance };
          });
          withDistance.sort((a, b) => {
            if (a.distance === null) return 1;
            if (b.distance === null) return -1;
            return parseFloat(a.distance) - parseFloat(b.distance);
          });
          setResults(withDistance);
        } else {
          setResults(data);
        }
      } catch (err) {
        setError(err.response?.data?.message || "No stores found");
      } finally {
        setLoading(false);
      }
    };
    if (medicineName) fetchResults();
  }, [medicineName]);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 p-8">
      <div className="max-w-[1100px] mx-auto">
        
        <div className="mb-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-sm text-slate-500 mb-2 hover:underline"
          >
            ← Back to Search
          </button>

          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Results for "{medicineName}"
          </h1>

          {hasLocation ? (
            <p className="text-sm text-green-600 mt-1"> Sorted by nearest store</p>
          ) : (
            <p className="text-sm text-amber-500 mt-1">
               Enable location on home page for distance sorting
            </p>
          )}
        </div>

        
        {loading && (
          <div className="flex flex-col items-center py-16">
            <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin" />
            <p className="text-sm text-slate-500 mt-4">Searching stores...</p>
          </div>
        )}

       
        {error && !loading && (
          <div className="bg-rose-50 border border-rose-200 rounded-xl p-8 text-center">
          
            <p className="text-rose-600 font-semibold text-base">{error}</p>
            <p className="text-sm text-slate-400 mt-2">No medical stores found with this medicine</p>
          </div>
        )}

     
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.map((medicine, index) => (
              <div
                key={medicine._id}
                onClick={() => navigate(`/store/${medicine.vendorId._id}`)}
                className={`bg-white border rounded-2xl p-5 cursor-pointer transition-transform transform hover:-translate-y-1 hover:shadow-lg relative ${
                  index === 0 && hasLocation ? "border-blue-200" : "border-gray-200"
                }`}
              >
                {index === 0 && hasLocation && (
                  <span className="absolute top-3 right-3 bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full border border-blue-200">
                     Nearest
                  </span>
                )}

                
                <div className="flex items-center gap-3 mb-3">
                  
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">
                      {medicine.vendorId.storeName}
                    </p>
                    <p className="text-xs text-slate-400">{medicine.vendorId.city}</p>
                  </div>
                </div>

           
                <p className="text-sm text-slate-500 mb-1"> {medicine.vendorId.address}</p>
                <p className="text-sm text-slate-500 mb-3"> {medicine.vendorId.phone}</p>

               
                <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                  <div>
                    <span className="bg-green-50 text-green-600 text-xs font-semibold px-3 py-1 rounded-full border border-green-100">
                      In Stock
                    </span>
                    <p className="text-blue-600 font-bold text-base mt-2">₹{medicine.price}</p>
                  </div>

                  
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;