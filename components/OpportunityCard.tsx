'use client';

import { Opportunity } from '@/types';
import { Calendar, MapPin, Building2, ExternalLink, Clock, Coins } from 'lucide-react';
import { format } from 'date-fns';

interface OpportunityCardProps {
  opportunity: Opportunity;
}

export default function OpportunityCard({ opportunity }: OpportunityCardProps) {
  const isExpiringSoon = opportunity.deadline &&
    new Date(opportunity.deadline) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-200">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              opportunity.type === 'scholarship'
                ? 'bg-blue-100 text-blue-700'
                : 'bg-green-100 text-green-700'
            }`}>
              {opportunity.type === 'scholarship' ? '🎓 Scholarship' : '💼 Internship'}
            </span>
            {isExpiringSoon && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                ⚡ Expiring Soon
              </span>
            )}
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">{opportunity.title}</h3>
        </div>
      </div>

      <p className="text-gray-600 mb-4 line-clamp-3">{opportunity.description}</p>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <Building2 className="w-4 h-4 mr-2" />
          <span className="font-medium">{opportunity.organization}</span>
        </div>

        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="w-4 h-4 mr-2" />
          <span>{opportunity.location || opportunity.country}</span>
        </div>

        {opportunity.deadline && (
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="w-4 h-4 mr-2" />
            <span>Deadline: {format(new Date(opportunity.deadline), 'MMM dd, yyyy')}</span>
          </div>
        )}

        {opportunity.duration && (
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="w-4 h-4 mr-2" />
            <span>{opportunity.duration}</span>
          </div>
        )}

        {opportunity.funding && (
          <div className="flex items-center text-sm text-gray-600">
            <Coins className="w-4 h-4 mr-2" />
            <span className="font-medium text-green-600">{opportunity.funding}</span>
          </div>
        )}
      </div>

      {opportunity.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {opportunity.tags.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {opportunity.requirements && opportunity.requirements.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-semibold text-gray-700 mb-1">Requirements:</p>
          <ul className="text-sm text-gray-600 list-disc list-inside">
            {opportunity.requirements.slice(0, 3).map((req, idx) => (
              <li key={idx}>{req}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <span className="text-xs text-gray-500">Source: {opportunity.source}</span>
        {opportunity.url && (
          <a
            href={opportunity.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
          >
            View Details
            <ExternalLink className="w-4 h-4 ml-2" />
          </a>
        )}
      </div>
    </div>
  );
}
