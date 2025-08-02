import { useNavigate } from "react-router-dom";
import Header from "./Header";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div>
      <Header />
      <p className="text-center mt-6 text-gray-700">
        Connecting athletes with opportunities that matter.
      </p>

      <h1 className="text-6xl font-extrabold mb-6">Welcome Tired people</h1>
      <p className="text-xl text-gray-300 mb-10 text-center max-w-2xl">
        Tired of going online to get an oppurtunity.
        <br />
        <br />
        Tired of searching
        <br />
        <br />
        Tired of not getting the results you want
        <br />
        <br />
        Click here and I'll get it done:)
      </p>
      <button
        onClick={() => navigate("/prop")} // ✅ points to Profile.js
        className="px-10 py-5 bg-blue-600 hover:bg-blue-800 rounded-full text-2xl shadow-lg transition-all"
      >
        Search
      </button>
    </div>
  );
}
