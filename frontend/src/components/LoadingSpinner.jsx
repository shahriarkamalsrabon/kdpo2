import React from 'react';

const LoadingSpinner = ({ size = 'md', text = 'Loading...' }) => {
  const sizeClasses = {
    sm: 'h-5 w-5',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16'
  };

  const borderWidth = {
    sm: 'border-2',
    md: 'border-[3px]',
    lg: 'border-[3px]',
    xl: 'border-4'
  };

  return (
    <div className="flex flex-col items-center justify-center p-6">
      <div className={`animate-spin rounded-full ${borderWidth[size]} border-slate-200 border-t-indigo-500 ${sizeClasses[size]}`}></div>
      {text && <p className="mt-3 text-sm text-slate-400 font-medium">{text}</p>}
    </div>
  );
};

export default LoadingSpinner;