const MetricCard = ({ label, value, trend }) => (
  <div className="p-4 bg-white rounded-lg shadow border border-gray-100">
    <p className="text-sm text-gray-500 uppercase tracking-wider font-medium">{label}</p>
    <div className="flex items-baseline gap-2">
      <span className="text-2xl font-bold text-gray-900">{value}</span>
      <span className={trend === 'up' ? 'text-green-500' : 'text-red-500'}>
        {trend === 'up' ? '↑' : '↓'}
      </span>
    </div>
  </div>
);

export default MetricCard;