import { X, LayoutDashboard, MessageSquare, History, FileText, User, LogOut, CreditCard } from 'lucide-react';
import Separator from './ui/Separator';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}

function Sidebar({ isOpen, onClose, currentPage, onNavigate }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'apply', icon: FileText, label: 'Apply for Exeat' },
    { id: 'history', icon: History, label: 'Exeat History' },
    { id: 'messages', icon: MessageSquare, label: 'Staff Messages' },
    { id: 'debts', icon: CreditCard, label: 'My Debts' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    onClose();
  };

  return (
    <>
      <div
        className={`fixed left-0 right-0 top-16 bottom-0 bg-black bg-opacity-50 z-30 transition-opacity ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      <div
        className={`fixed top-16 left-0 bottom-0 h-auto w-64 bg-white z-30 transform transition-transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* <div className="flex items-center justify-end p-3 border-b">
          <button onClick={onClose} className="p-2 rounded-md hover:bg-gray-100">
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div> */}

        <nav className="p-4">
          {menuItems.filter(i => i.id !== 'profile').map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2 rounded-md mb-1 transition-colors ${
                currentPage === item.id
                  ? 'bg-[#004f41] text-white'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <item.icon className={`${currentPage === item.id ? 'text-white' : 'text-gray-500'} w-5 h-5`} />
              <span className={`text-sm font-medium ${currentPage === item.id ? 'text-white' : ''}`}>{item.label}</span>
            </button>
          ))}

          <Separator />

          {/* ensure a larger gap between separator and profile link */}
          <div className="mb-4" />

          {/* Profile separate group */}
          {menuItems.filter(i => i.id === 'profile').map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2 rounded-md mb-1 transition-colors ${
                currentPage === item.id
                  ? 'bg-[#004f41] text-white'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <item.icon className={`${currentPage === item.id ? 'text-white' : 'text-gray-500'} w-5 h-5`} />
              <span className={`text-sm font-medium ${currentPage === item.id ? 'text-white' : ''}`}>{item.label}</span>
            </button>
          ))}

          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-md text-red-600 hover:bg-red-50 mt-2">
            <LogOut className="w-5 h-5 text-red-600" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </nav>
      </div>
    </>
  );
}

export default Sidebar;
