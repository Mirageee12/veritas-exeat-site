import React from 'react';

interface AvatarProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  size?: 'sm' | 'md' | 'lg';
}

export default function Avatar({ size = 'md', className = '', ...props }: AvatarProps) {
  const sizes: Record<string,string> = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-24 h-24',
  };
  return (
    <div className={`rounded-full overflow-hidden bg-gray-300 ${sizes[size]} ${className}`}>
      <img {...props} className="w-full h-full object-cover" />
    </div>
  );
}
