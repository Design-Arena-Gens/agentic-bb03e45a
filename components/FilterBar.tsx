'use client';

import { Search, Filter } from 'lucide-react';

interface FilterBarProps {
  filters: {
    type: string;
    country: string;
    search: string;
  };
  onFilterChange: (filters: any) => void;
}

export default function FilterBar({ filters, onFilterChange }: FilterBarProps) {
  const handleTypeChange = (type: string) => {
    onFilterChange({ ...filters, type });
  };

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ ...filters, country: e.target.value });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, search: e.target.value });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="flex items-center mb-4">
        <Filter className="w-5 h-5 mr-2 text-primary-600" />
        <h2 className="text-lg font-semibold text-gray-900">Filter Opportunities</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search keywords..."
            value={filters.search}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {/* Type Filter */}
        <div className="flex gap-2">
          <button
            onClick={() => handleTypeChange('all')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
              filters.type === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => handleTypeChange('scholarship')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
              filters.type === 'scholarship'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            🎓 Scholarships
          </button>
          <button
            onClick={() => handleTypeChange('internship')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
              filters.type === 'internship'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            💼 Internships
          </button>
        </div>

        {/* Country Filter */}
        <select
          value={filters.country}
          onChange={handleCountryChange}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="">All Countries</option>
          <option value="Algeria">Algeria</option>
          <option value="Europe">Europe (General)</option>
          <option value="Germany">Germany</option>
          <option value="France">France</option>
          <option value="United Kingdom">United Kingdom</option>
          <option value="Spain">Spain</option>
          <option value="Italy">Italy</option>
          <option value="Netherlands">Netherlands</option>
          <option value="Belgium">Belgium</option>
          <option value="Sweden">Sweden</option>
        </select>
      </div>
    </div>
  );
}
