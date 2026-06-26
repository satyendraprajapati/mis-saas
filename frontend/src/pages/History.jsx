import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getReports } from "../services/api";

export default function History() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const data = await getReports();
      setReports(data.reports);
    } catch (err) {
      setError("Reports load nahi hui. Backend chal raha hai?");
    } finally {
      setLoading(false);
    }
  };

  const handleView = (report) => {
    // Report ko localStorage mein save karo aur dashboard pe jaao
    localStorage.setItem(
      "lastUpload",
      JSON.stringify({
        filename: report.filename,
        file_size_mb: report.file_size_mb,
        total_rows: report.total_rows,
        total_columns: report.total_columns,
        status: report.status,
        numeric_summary: {},
        columns: [],
      }),
    );
    navigate("/dashboard");
  };

  // Loading state
  if (loading)
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="text-4xl mb-4">⏳</div>
        <p className="text-gray-500">Reports load ho rahi hain...</p>
      </div>
    );

  // Error state
  if (error)
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="text-4xl mb-4">❌</div>
        <p className="text-red-500">{error}</p>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Upload History</h1>
          <p className="text-gray-500 text-sm mt-1">
            {reports.length} reports found
          </p>
        </div>
        <Link
          to="/upload"
          className="bg-purple-600 text-white px-4 py-2 rounded-lg
                     text-sm hover:bg-purple-700 transition-colors"
        >
          + New Upload
        </Link>
      </div>

      {/* Empty state */}
      {reports.length === 0 && (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">📂</div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Koi upload nahi mili
          </h2>
          <p className="text-gray-500 mb-6">
            Pehli file upload karo — yahan history dikhegi
          </p>
          <Link
            to="/upload"
            className="bg-purple-600 text-white px-6 py-3
                       rounded-xl hover:bg-purple-700 transition-colors"
          >
            Upload File →
          </Link>
        </div>
      )}

      {/* Reports List */}
      <div className="space-y-3">
        {reports.map((report) => (
          <div
            key={report.id}
            className="bg-white rounded-2xl p-5 border border-gray-100
                          hover:border-purple-200 transition-colors"
          >
            <div className="flex items-center justify-between">
              {/* Left — File info */}
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 bg-purple-100 rounded-xl
                                flex items-center justify-center text-xl"
                >
                  📊
                </div>
                <div>
                  <p className="font-medium text-gray-800">{report.filename}</p>
                  <p className="text-sm text-gray-400 mt-0.5">
                    {report.total_rows?.toLocaleString("en-IN")} rows ·{" "}
                    {report.total_columns} columns · {report.file_size_mb} MB
                  </p>
                </div>
              </div>

              {/* Right — Status + Date + Action */}
              <div className="flex items-center gap-4">
                <span
                  className={`text-xs px-3 py-1 rounded-full font-medium
                  ${
                    report.status === "success"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {report.status === "success" ? "✅ Success" : "❌ Failed"}
                </span>
                <p className="text-xs text-gray-400">
                  {new Date(report.uploaded_at).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
                <button
                  onClick={() => handleView(report)}
                  className="bg-purple-50 text-purple-600 px-3 py-1.5
                             rounded-lg text-sm hover:bg-purple-100
                             transition-colors font-medium"
                >
                  View →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
