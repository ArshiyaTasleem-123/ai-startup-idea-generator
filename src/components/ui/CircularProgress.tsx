import React from 'react';
import { cn } from '../../utils/helpers';

interface CircularProgressProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  thickness?: number;
  showValue?: boolean;
  label?: string;
  color?: string;
  className?: string;
}

const sizes = {
  sm: 'w-16 h-16',
  md: 'w-24 h-24',
  lg: 'w-32 h-32',
};

export const CircularProgress: React.FC<CircularProgressProps> = ({
  value,
  max = 100,
  size = 'md',
  thickness = 8,
  showValue = true,
  label,
  color,
  className,
}) => {
  const percentage = (value / max) * 100;
  const radius = 50 - thickness / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const defaultColor =
    percentage >= 80
      ? '#22c55e'
      : percentage >= 60
        ? '#3b82f6'
        : percentage >= 40
          ? '#eab308'
          : '#ef4444';

  return (
    <div className={cn('flex flex-col items-center', className)}>
      <div className={cn('relative', sizes[size])}>
        <svg className="transform -rotate-90 w-full h-full" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={thickness}
            className="text-gray-200 dark:text-gray-700"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={color || defaultColor}
            strokeWidth={thickness}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        {showValue && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              {Math.round(percentage)}
            </span>
          </div>
        )}
      </div>
      {label && (
        <span className="mt-2 text-sm font-medium text-gray-600 dark:text-gray-400">
          {label}
        </span>
      )}
    </div>
  );
};
