import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { uploadFile } from "../services/api";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files[0];
    if (dropped) {
      setFile(dropped);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Pehle file select karo");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await uploadFile(file);
      // Result ko localStorage mein save karo dashboard ke liye
      localStorage.setItem("lastUpload", JSON.stringify(result));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.detail || "Upload failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Upload Your File
        </h1>
        <p className="text-gray-500">
          Excel ya CSV file upload karo — instant dashboard milega
        </p>
      </div>

      {/* Drop Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        className="border-2 border-dashed border-purple-300 rounded-2xl
                   p-12 text-center mb-6 hover:border-purple-500
                   hover:bg-purple-50 transition-all cursor-pointer"
        onClick={() => document.getElementById("fileInput").click()}
      >
        <div className="text-5xl mb-4">📂</div>
        {file ? (
          <div>
            <p className="font-medium text-gray-800">{file.name}</p>
            <p className="text-sm text-gray-500 mt-1">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        ) : (
          <div>
            <p className="text-gray-600 font-medium">
              File yahan drag karo ya click karo
            </p>
            <p className="text-gray-400 text-sm mt-1">
              .xlsx, .xls, .csv supported • Max 10MB
            </p>
          </div>
        )}
        <input
          id="fileInput"
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* Error */}
      {error && (
        <div
          className="bg-red-50 border border-red-200 text-red-700
                        rounded-xl p-4 mb-6 text-sm"
        >
          ❌ {error}
        </div>
      )}

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="w-full bg-purple-600 text-white py-4 rounded-xl
                   font-medium text-lg hover:bg-purple-700 transition-colors
                   disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "⏳ Processing..." : "🚀 Upload & Generate Dashboard"}
      </button>

      {/* Supported formats */}
      <p className="text-center text-gray-400 text-sm mt-4">
        Sales data, MIS reports, inventory — sab kaam karega
      </p>
    </div>
  );
}
