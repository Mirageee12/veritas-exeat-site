import React from 'react';

export default function Separator({ className = '' }: { className?: string }) {
  return <div className={`border-t border-gray-100 my-3 ${className}`} />;
}
