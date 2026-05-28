import { useState } from 'react';
import { Menu } from 'lucide-react';
import Button from './ui/Button';
import Avatar from './ui/Avatar';
import veritasLogo from '../../veritas-logo.png';
import frank from '../frank.jpg';

interface HeaderProps {
  onMenuClick: () => void;
}

function Header({ onMenuClick }: HeaderProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <button onClick={onMenuClick} className="p-1">
            <Menu className="w-5 h-5 text-gray-700" />
          </button>

          <div className="flex items-center gap-2">
            {!logoError ? (
              <img
                src={veritasLogo}
                alt="Veritas University"
                className="w-6 h-6 object-cover rounded"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="w-6 h-6 bg-teal-700 rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">V</span>
              </div>
            )}

            <span className="text-gray-800 font-medium text-sm">Exeat System</span>
          </div>
        </div>

        <Avatar src={frank} alt="Profile" size="sm" />
      </div>
    </header>
  );
}

export default Header;
