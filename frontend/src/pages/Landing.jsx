import { Link } from "react-router-dom";

const features = [
  {
    icon: "📊",
    title: "Auto Dashboard",
    desc: "Excel upload karo — instant charts aur summary milega",
  },
  {
    icon: "🧹",
    title: "Smart Cleaning",
    desc: "Messy data automatically clean hoga — manually kuch nahi karna",
  },
  {
    icon: "🇮🇳",
    title: "India Ready",
    desc: "₹ format, L/Cr numbers, Indian date format — sab built-in",
  },
];

export default function Landing() {
  return (
    <div className="max-w-6xl mx-auto px-6">
      {/* Hero Section */}
      <div className="text-center py-20">
        <div
          className="inline-block bg-purple-100 text-purple-700 text-sm
                        font-medium px-4 py-1 rounded-full mb-6"
        >
          Built for Indian SMEs 🇮🇳
        </div>
        <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
          MIS Reports in Minutes,
          <br />
          <span className="text-purple-600">Not Days</span>
        </h1>
        <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
          Excel file upload karo — automated dashboard, clean data, aur instant
          insights milenge. Finance teams ke liye banaya gaya hai.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            to="/upload"
            className="bg-purple-600 text-white px-8 py-3 rounded-xl
                       text-lg font-medium hover:bg-purple-700 transition-colors"
          >
            Upload Your File →
          </Link>
          <Link
            to="/dashboard"
            className="border border-gray-300 text-gray-700 px-8 py-3
                       rounded-xl text-lg hover:bg-gray-50 transition-colors"
          >
            View Demo
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-20">
        {[
          { value: "44,000+", label: "Rows processed" },
          { value: "3-5 days", label: "Time saved per month" },
          { value: "10x", label: "Faster than manual" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl p-6 text-center
                          border border-gray-100"
          >
            <div className="text-3xl font-bold text-purple-600 mb-1">
              {stat.value}
            </div>
            <div className="text-gray-500 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="grid grid-cols-3 gap-6 mb-20">
        {features.map((f) => (
          <div
            key={f.title}
            className="bg-white rounded-2xl p-6 border border-gray-100"
          >
            <div className="text-3xl mb-4">{f.icon}</div>
            <h3 className="font-semibold text-gray-800 mb-2">{f.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="bg-purple-600 rounded-3xl p-12 text-center mb-20">
        <h2 className="text-3xl font-bold text-white mb-4">
          Ready to automate your MIS?
        </h2>
        <p className="text-purple-200 mb-8">
          Pehla upload free hai — koi credit card nahi chahiye
        </p>
        <Link
          to="/upload"
          className="bg-white text-purple-600 px-8 py-3 rounded-xl
                     font-medium hover:bg-purple-50 transition-colors"
        >
          Start Free →
        </Link>
      </div>
    </div>
  );
}
