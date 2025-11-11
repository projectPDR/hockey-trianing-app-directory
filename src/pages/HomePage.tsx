import { useQuery } from "convex/react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../../convex/_generated/api";
import AppCard from "../components/AppCard";
import FilterSidebar from "../components/FilterSidebar";

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get("search");
  
  const [filters, setFilters] = useState({
    focusArea: undefined as string | undefined,
    platform: undefined as string | undefined,
    priceTier: undefined as string | undefined,
    skillLevel: undefined as string | undefined,
  });

  const apps = useQuery(api.apps.listApps, filters);
  const searchResults = useQuery(api.apps.searchApps,
    searchTerm ? { searchTerm } : "skip"
  );

  const displayApps = searchTerm ? searchResults : apps;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {searchTerm && (
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Search results for "{searchTerm}"
          </h1>
          <p className="text-gray-600 mt-1">
            {searchResults?.length || 0} apps found
          </p>
        </div>
      )}

      {!searchTerm && (
        <>
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Hockey Training App Directory
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover the best hockey training apps to improve your skills, fitness, and game knowledge.
            </p>
          </div>
        </>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 flex-shrink-0">
          <FilterSidebar selectedFilters={filters} onFilterChange={setFilters} />
        </aside>

        <main className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {searchTerm ? "Search Results" : "All Apps"}
            </h2>
            <span className="text-sm text-gray-600">
              {displayApps?.length || 0} apps
            </span>
          </div>

          {displayApps === undefined ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : displayApps.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">No apps found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {displayApps.map((app) => (
                <AppCard key={app._id} app={app} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
