import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetches from your Express server via the proxy in package.json
    fetch('/api/metrics/dev_01')
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  if (loading) return <div className="p-10 text-center">Loading Developer Metrics...</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen font-sans">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">Developer Productivity: IC View</h1>
        <p className="text-gray-500 text-sm">Real-time performance insights based on SDLC data.</p>
      </header>

      {/* Metric Cards Section [cite: 15] */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <MetricCard title="Lead Time" value={data.metrics.leadTime} unit="days" color="blue" />
        <MetricCard title="Deployment Frequency" value={data.metrics.deploymentFrequency} unit="per month" color="green" />
        <MetricCard title="Bug Rate" value={(parseFloat(data.metrics.bugRate) * 100).toFixed(1)} unit="%" color="red" />
      </div>

      {/* THE STORY: Moving from raw metrics to understanding [cite: 11, 12] */}
      <div className="bg-white p-8 rounded-xl shadow-md border-l-8 border-indigo-500">
        <h2 className="text-xl font-bold mb-3 text-gray-800">The Likely Story</h2>
        <p className="text-gray-600 leading-relaxed">
          Your <strong>Cycle Time ({data.metrics.cycleTime} days)</strong> is excellent, but your <strong>Lead Time ({data.metrics.leadTime} days)</strong> is high. 
          This suggests that while you finish tasks quickly, your code is likely stuck in the "Review" or "Waiting for Deploy" phase[cite: 15].
        </p>
        
        <div className="mt-6 p-4 bg-indigo-50 rounded-lg">
          <h3 className="font-bold text-indigo-800 mb-2">Suggested Next Steps [cite: 15]</h3>
          <ul className="list-disc ml-5 text-indigo-900 space-y-1">
            <li>Review the <strong>3 pending Pull Requests</strong> currently waiting for feedback.</li>
            <li>Schedule a brief sync with the DevOps team to understand deployment bottlenecks.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ title, value, unit, color }) => {
  const colors = {
    blue: "text-blue-600",
    green: "text-green-600",
    red: "text-red-600"
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 transition-transform hover:scale-105">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">{title}</h3>
      <div className="flex items-baseline">
        <span className={`text-4xl font-black ${colors[color]}`}>{value}</span>
        <span className="ml-2 text-gray-500 font-medium">{unit}</span>
      </div>
    </div>
  );
};

export default Dashboard;