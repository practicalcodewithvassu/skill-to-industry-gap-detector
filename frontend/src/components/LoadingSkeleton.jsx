/**
 * Loading Skeleton Component
 * Shows animated placeholders while content loads
 */

import React from 'react';

const Skeleton = ({ className = '', variant = 'default' }) => {
  const baseClasses = "animate-pulse bg-gray-200 dark:bg-gray-700 rounded";

  if (variant === 'text') {
    return <div className={`${baseClasses} h-4 ${className}`} />;
  }

  if (variant === 'title') {
    return <div className={`${baseClasses} h-6 w-3/4 ${className}`} />;
  }

  if (variant === 'avatar') {
    return <div className={`${baseClasses} h-12 w-12 rounded-full ${className}`} />;
  }

  if (variant === 'card') {
    return (
      <div className={`${baseClasses} h-32 w-full ${className}`}>
        <div className="p-4 space-y-3">
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-2/3"></div>
        </div>
      </div>
    );
  }

  return <div className={`${baseClasses} ${className}`} />;
};

const AnalysisSkeleton = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Skeleton className="h-32" />
      <Skeleton className="h-32" />
      <Skeleton className="h-32" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Skeleton className="h-64" />
      <Skeleton className="h-64" />
    </div>
    <Skeleton className="h-48" />
  </div>
);

const ProfileSkeleton = () => (
  <div className="space-y-6">
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div className="flex items-center space-x-4 mb-6">
        <Skeleton variant="avatar" />
        <div className="space-y-2">
          <Skeleton variant="title" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-10 w-full" />
        </div>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Skeleton variant="card" />
      <Skeleton variant="card" />
    </div>
  </div>
);

export { Skeleton, AnalysisSkeleton, ProfileSkeleton };