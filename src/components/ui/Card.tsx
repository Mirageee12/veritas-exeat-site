import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  subtle?: boolean;
}

export default function Card({ className = '', subtle = false, children, ...props }: CardProps) {
  return (
    <div className={`bg-white rounded-lg shadow-sm p-4 ${subtle ? 'bg-gray-50' : ''} ${className}`} {...props}>
      {children}
    </div>
  );
}
