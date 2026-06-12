import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [query, setQuery] = useState("");
  const [locStatus, setLocStatus] = useState("");
  const [coords, setCoords] = useState(null);
  const [locLoading, setLocLoading] = useState(false);
  const navigate = useNavigate();

  const handleDetectLocation = () => {
       setLocLoading(true);
    setLocStatus("Detecting...");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({ lat: position.coords.latitude, lng: position.coords.longitude });
        setLocStatus("Location detected");
        setLocLoading(false);
      },
      () => {
        setLocStatus("Permission denied");
        setLocLoading(false);
      }
    );
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    if (coords) {
      navigate(`/search?name=${query.trim()}&lat=${coords.lat}&lng=${coords.lng}`);
    } else {
      navigate(`/search?name=${query.trim()}`);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center p-8 bg-slate-50">
      {/* Hero */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-1 text-sm text-blue-600 font-medium mb-6">
          Medicine Search Platform
        </div>

        <h1 className="text-[52px] font-extrabold text-slate-900 leading-tight mb-4">
          Find Medicines<br />
          <span className="text-blue-600">Near You</span>
        </h1>

        <p className="text-lg text-slate-500 max-w-[480px] mx-auto leading-relaxed">
          Search any medicine and instantly see which nearby medical stores.
        </p>
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl border border-gray-200 p-8 w-full max-w-[560px] shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
        {/* Location Row */}
        <div
          className={`flex items-center justify-between rounded-lg p-3 mb-5 ${
            coords ? "bg-green-50 border-green-200 border" : "bg-slate-50 border-gray-200 border"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span className="text-xl">{coords ? "" : ""}</span>
            <div>
              <p className="text-sm font-semibold text-slate-700">
                {coords ? "Location detected" : "Your location"}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                {coords
                  ? `${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`
                  : locStatus || "Enable for nearest store sorting"}
              </p>
            </div>
          </div>

          <button
            onClick={handleDetectLocation}
            disabled={!!coords || locLoading}
            className={`rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap transition ${
              coords
                ? "bg-green-100 text-green-600 cursor-default"
                : "bg-blue-600 text-white hover:bg-blue-700"
            } ${locLoading ? "opacity-80 cursor-wait" : ""}`}
          >
            {locLoading ? "Detecting..." : coords ? "Detected ✓" : "Detect Location"}
          </button>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-2.5">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search medicine... e.g. Paracetamol"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 text-base border-[1.5px] border-gray-200 rounded-lg outline-none bg-slate-50 text-slate-900 transition-colors focus:border-blue-600"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white rounded-lg px-6 py-3.5 text-base font-extrabold hover:bg-blue-700 cursor-pointer"
          >
            Search
          </button>
        </form>

        {!coords && (
          <p className="text-xs text-amber-500 mt-3 text-center">
           Detect your location to sort results by nearest store
          </p>
        )}
      </div>
    </div>
  );
};

export default Home;