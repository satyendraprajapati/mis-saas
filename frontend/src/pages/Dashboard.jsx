import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("lastUpload");
    if (saved) setData(JSON.parse(saved));
  }, []);

  if (!data)
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="text-6xl mb-4">📊</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Koi data nahi mila
        </h2>
        <p className="text-gray-500 mb-8">Pehle ek file upload karo</p>
        <Link
          to="/upload"
          className="bg-purple-600 text-white px-6 py-3
                   rounded-xl hover:bg-purple-700 transition-colors"
        >
          Upload File →
        </Link>
      </div>
    );

  // Chart data banao numeric summary se
  const chartData = Object.entries(data.numeric_summary || {})
    .slice(0, 6)
    .map(([key, val]) => ({
      name: key.length > 10 ? key.substring(0, 10) + "..." : key,
      total: val.total,
      average: val.average,
    }));

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">{data.filename}</p>
        </div>
        <Link
          to="/upload"
          className="bg-purple-600 text-white px-4 py-2 rounded-lg
                     text-sm hover:bg-purple-700 transition-colors"
        >
          + New Upload
        </Link>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          {
            label: "Total Rows",
            value: data.total_rows?.toLocaleString("en-IN"),
          },
          { label: "Total Columns", value: data.total_columns },
          { label: "File Size", value: `${data.file_size_mb} MB` },
          { label: "Status", value: "✅ Ready" },
        ].map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl p-5 border border-gray-100"
          >
            <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">
              {card.label}
            </p>
            <p className="text-2xl font-bold text-gray-900">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Numeric Summary Cards */}
      {Object.keys(data.numeric_summary || {}).length > 0 && (
        <div className="grid grid-cols-3 gap-4 mb-8">
          {Object.entries(data.numeric_summary)
            .slice(0, 3)
            .map(([col, vals]) => (
              <div
                key={col}
                className="bg-white rounded-2xl p-5 border border-gray-100"
              >
                <p className="text-gray-500 text-xs uppercase tracking-wide mb-3">
                  {col}
                </p>
                <p className="text-3xl font-bold text-purple-600 mb-3">
                  {vals.formatted}
                </p>
                <div className="grid grid-cols-3 gap-2 text-center">
                  {[
                    {
                      label: "Avg",
                      value: vals.average?.toLocaleString("en-IN"),
                    },
                    { label: "Max", value: vals.max?.toLocaleString("en-IN") },
                    { label: "Min", value: vals.min?.toLocaleString("en-IN") },
                  ].map((s) => (
                    <div key={s.label} className="bg-gray-50 rounded-lg p-2">
                      <p className="text-xs text-gray-400">{s.label}</p>
                      <p className="text-xs font-medium text-gray-700">
                        {s.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Bar Chart */}
      {/* Bar Chart — Alag alag charts banao scale issue fix karne ke liye */}
      {Object.entries(data.numeric_summary || {})
        .slice(0, 3)
        .map(([col, vals]) => (
          <div
            key={col}
            className="bg-white rounded-2xl p-6 border border-gray-100 mb-4"
          >
            <h3 className="font-semibold text-gray-800 mb-1">{col}</h3>
            <p className="text-sm text-gray-400 mb-4">
              Total: {vals.formatted}
            </p>
            <ResponsiveContainer width="100%" height={80}>
              <BarChart
                data={[
                  { name: "Average", value: Math.abs(vals.average) },
                  { name: "Max", value: Math.abs(vals.max) },
                  { name: "Min", value: Math.abs(vals.min) },
                ]}
              >
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                />
                <YAxis hide />
                <Tooltip
                  formatter={(v) =>
                    v?.toLocaleString("en-IN", { maximumFractionDigits: 0 })
                  }
                />
                <Bar dataKey="value" fill="#9333ea" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ))}
      {/* Columns List */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100">
        <h3 className="font-semibold text-gray-800 mb-4">
          Detected Columns ({data.total_columns})
        </h3>
        <div className="flex flex-wrap gap-2">
          {data.columns?.map((col) => (
            <span
              key={col}
              className="bg-purple-50 text-purple-700 text-xs
                             px-3 py-1 rounded-full border border-purple-100"
            >
              {col}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
