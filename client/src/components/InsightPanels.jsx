import { getMetricStory } from '../utils/metricHelpers';

const InsightPanel = ({ metrics }) => {
  const story = getMetricStory(metrics);

  return (
    <div className="p-6 bg-white rounded-xl shadow-md border-t-4 border-indigo-500">
      <h2 className="text-xl font-bold mb-2">The Story Behind the Data</h2>
      <p className="text-gray-700 italic">"{story}"</p>
      
      <div className="mt-4">
        <h3 className="font-semibold text-indigo-600">Recommended Action:</h3>
        <button className="mt-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded hover:bg-indigo-100">
          Review Pending PRs (3)
        </button>
      </div>
    </div>
  );
};

export default InsightPanel;