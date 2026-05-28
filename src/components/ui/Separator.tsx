import React from 'react';

export default function Separator({ className = '' }: { className?: string }) {
  return <div className={`border-t border-gray-200 my-3 ${className}`} />;
}
