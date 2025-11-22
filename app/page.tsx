'use client';

import { useState, useEffect } from 'react';
import { Opportunity } from '@/types';
import OpportunityCard from '@/components/OpportunityCard';
import FilterBar from '@/components/FilterBar';
import { GraduationCap, Briefcase, TrendingUp, Bell } from 'lucide-react';

export default function Home() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: 'all',
    country: '',
    search: '',
  });

  useEffect(() => {
    fetchOpportunities();
  }, [filters]);

  const fetchOpportunities = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.type !== 'all') params.append('type', filters.type);
      if (filters.country) params.append('country', filters.country);
      if (filters.search) params.append('search', filters.search);

      const response = await fetch(`/api/opportunities?${params}`);
      const data = await response.json();
      setOpportunities(data);
    } catch (error) {
      console.error('Error fetching opportunities:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    total: opportunities.length,
    scholarships: opportunities.filter(o => o.type === 'scholarship').length,
    internships: opportunities.filter(o => o.type === 'internship').length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                <GraduationCap className="w-8 h-8 mr-3 text-primary-600" />
                Algeria Opportunities
              </h1>
              <p className="text-gray-600 mt-1">
                European Scholarships & CS Internships for Algerian Students
              </p>
            </div>
            <button className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
              <Bell className="w-4 h-4 mr-2" />
              Subscribe
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Total Opportunities</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stats.total}</p>
              </div>
              <TrendingUp className="w-10 h-10 text-primary-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Scholarships</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stats.scholarships}</p>
              </div>
              <GraduationCap className="w-10 h-10 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Internships</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stats.internships}</p>
              </div>
              <Briefcase className="w-10 h-10 text-green-600" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <FilterBar filters={filters} onFilterChange={setFilters} />

        {/* Opportunities Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : opportunities.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-600 text-lg">No opportunities found matching your filters.</p>
            <button
              onClick={() => setFilters({ type: 'all', country: '', search: '' })}
              className="mt-4 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {opportunities.map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">About</h3>
              <p className="text-sm text-gray-600">
                Aggregating European scholarships and CS internships for Algerian students.
                Updated every 6 hours with new opportunities.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Resources</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li><a href="#" className="hover:text-primary-600">How to Apply</a></li>
                <li><a href="#" className="hover:text-primary-600">Success Stories</a></li>
                <li><a href="#" className="hover:text-primary-600">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Contact</h3>
              <p className="text-sm text-gray-600">
                Have an opportunity to share?<br />
                Join our Telegram channel or submit via the form.
              </p>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-600">
            <p>&copy; 2024 Algeria Opportunities. Data sourced from public feeds and community contributions.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
