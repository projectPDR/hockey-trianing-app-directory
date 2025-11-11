import { Link } from "react-router-dom";

interface FilterSidebarProps {
  selectedFilters: {
    focusArea?: string;
    platform?: string;
    priceTier?: string;
    skillLevel?: string;
  };
  onFilterChange: (filters: any) => void;
}

const filterOptions = {
  focusAreas: [
    "skating",
    "shooting", 
    "stickhandling",
    "fitness",
    "tactics",
    "positioning",
    "goaltending",
    "analytics",
    "special teams",
    "basics"
  ],
  platforms: ["iOS", "Android", "web"],
  priceTiers: ["budget", "mid", "premium"],
  skillLevels: ["beginner", "intermediate", "elite", "pro"],
};

export default function FilterSidebar({ selectedFilters, onFilterChange }: FilterSidebarProps) {
  const handleFilterClick = (category: string, value: string) => {
    const currentValue = selectedFilters[category as keyof typeof selectedFilters];
    const newFilters = {
      ...selectedFilters,
      [category]: currentValue === value ? undefined : value,
    };
    onFilterChange(newFilters);
  };

  const clearAllFilters = () => {
    onFilterChange({});
  };

  const hasActiveFilters = Object.values(selectedFilters).some(Boolean);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="text-sm text-blue-600 hover:text-blue-700"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Focus Area</h4>
          <div className="space-y-2">
            {filterOptions.focusAreas.map((area) => (
              <button
                key={area}
                onClick={() => handleFilterClick("focusArea", area)}
                className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  selectedFilters.focusArea === area
                    ? "bg-blue-100 text-blue-800"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {area}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Platform</h4>
          <div className="space-y-2">
            {filterOptions.platforms.map((platform) => (
              <button
                key={platform}
                onClick={() => handleFilterClick("platform", platform)}
                className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  selectedFilters.platform === platform
                    ? "bg-blue-100 text-blue-800"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {platform}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Price Tier</h4>
          <div className="space-y-2">
            {filterOptions.priceTiers.map((tier) => (
              <button
                key={tier}
                onClick={() => handleFilterClick("priceTier", tier)}
                className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  selectedFilters.priceTier === tier
                    ? "bg-blue-100 text-blue-800"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {tier} {tier === 'budget' ? '($)' : tier === 'mid' ? '($$)' : '($$$)'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Skill Level</h4>
          <div className="space-y-2">
            {filterOptions.skillLevels.map((level) => (
              <button
                key={level}
                onClick={() => handleFilterClick("skillLevel", level)}
                className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  selectedFilters.skillLevel === level
                    ? "bg-blue-100 text-blue-800"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Browse Collections</h4>
        <div className="space-y-2">
          <Link
            to="/collection/focusArea/skating"
            className="block text-sm text-blue-600 hover:text-blue-700"
          >
            Skating Apps
          </Link>
          <Link
            to="/collection/focusArea/shooting"
            className="block text-sm text-blue-600 hover:text-blue-700"
          >
            Shooting Apps
          </Link>
          <Link
            to="/collection/priceTier/budget"
            className="block text-sm text-blue-600 hover:text-blue-700"
          >
            Budget Apps
          </Link>
          <Link
            to="/collection/skillLevel/beginner"
            className="block text-sm text-blue-600 hover:text-blue-700"
          >
            Beginner Apps
          </Link>
        </div>
      </div>
    </div>
  );
}
