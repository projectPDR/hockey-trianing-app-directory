import { useParams, Link } from "react-router-dom";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import AppCard from "../components/AppCard";

const categoryLabels = {
  focusArea: "Focus Area",
  platform: "Platform", 
  priceTier: "Price Tier",
  skillLevel: "Skill Level",
};

export default function CollectionPage() {
  const { category, value } = useParams<{ category: string; value: string }>();
  
  const apps = useQuery(api.apps.getAppsByCategory, 
    category && value ? { category, value } : "skip"
  );

  if (!category || !value) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Invalid Collection</h1>
          <Link to="/" className="text-blue-600 hover:text-blue-700">
            ← Back to directory
          </Link>
        </div>
      </div>
    );
  }

  const categoryLabel = categoryLabels[category as keyof typeof categoryLabels] || category;
  const displayValue = value.charAt(0).toUpperCase() + value.slice(1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/" className="text-blue-600 hover:text-blue-700 mb-6 inline-block">
        ← Back to directory
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {displayValue} Apps
        </h1>
        <p className="text-lg text-gray-600">
          Apps in the {categoryLabel.toLowerCase()}: {displayValue}
        </p>
        {apps && (
          <p className="text-sm text-gray-500 mt-2">
            {apps.length} apps found
          </p>
        )}
      </div>

      {apps === undefined ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : apps.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600">No apps found in this collection.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {apps.map((app) => (
            <AppCard key={app._id} app={app} />
          ))}
        </div>
      )}
    </div>
  );
}
