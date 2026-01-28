import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { cn } from '@/app/lib/utils';

interface DisclaimerProps {
  className?: string;
  variant?: 'default' | 'compact';
}

export const Disclaimer: React.FC<DisclaimerProps> = ({ 
  className,
  variant = 'default'
}) => {
  if (variant === 'compact') {
    return (
      <div className={cn(
        "flex items-center justify-center gap-2 py-2 px-4 bg-amber-50/80 border-t border-amber-200/50 backdrop-blur-sm",
        className
      )}>
        <AlertTriangle className="h-3.5 w-3.5 text-amber-600 shrink-0" />
        <p className="text-xs text-amber-700 font-medium">
          <span className="font-semibold">Demo Only:</span> This website is for demonstration purposes. No real services, authentication, or payments are provided.
        </p>
      </div>
    );
  }

  return (
    <div className={cn(
      "flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg shadow-sm",
      className
    )}>
      <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-sm font-semibold text-amber-900 mb-1">
          Demonstration Only
        </p>
        <p className="text-xs text-amber-700 leading-relaxed">
          This website is for demonstration purposes only. No real services, authentication, or payments are provided.
        </p>
      </div>
    </div>
  );
};
