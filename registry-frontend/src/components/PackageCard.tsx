import Link from 'next/link';
import { Package, CalendarIcon, GitBranchIcon } from 'lucide-react';
import { Package as PackageType } from '@/types/package';

interface PackageCardProps {
  package: PackageType;
}

export default function PackageCard({ package: pkg }: PackageCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <Link href={`/package/${pkg.name}`} className="block">
            <h3 className="text-lg font-semibold text-gray-900 hover:text-primary-600 transition-colors">
              {pkg.name}
            </h3>
          </Link>

          {pkg.description && (
            <p className="text-gray-600 mt-1 line-clamp-2">{pkg.description}</p>
          )}

          <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <CalendarIcon className="w-4 h-4" />
              <span>Created {formatDate(pkg.created_at)}</span>
            </div>

            <div className="flex items-center space-x-1">
              <GitBranchIcon className="w-4 h-4" />
              <span>Updated {formatDate(pkg.updated_at)}</span>
            </div>
          </div>
        </div>

        <div className="ml-4">
          <Package className="w-6 h-6 text-primary-600" />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <Link
          href={`/package/${pkg.name}`}
          className="text-primary-600 hover:text-primary-700 text-sm font-medium"
        >
          View details →
        </Link>

        <button className="btn btn-secondary text-xs px-3 py-1">
          Install
        </button>
      </div>
    </div>
  );
}